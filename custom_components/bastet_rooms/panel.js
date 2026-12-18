const messages = {
  "en": {
    "previewId":"Preview", "pendingId":"Enter a name to preview the helper ID",
    "another":"Add another","choose":"Select an entity","size":"Size","uShort":"U-value",
    "more":"More options","expand":"Expand all","collapse":"Collapse all",
    "ambient":"Ambient", "activity":"Movement and occupancy", "offline":"No communication",
    "coverLine":"Window blind", "uValue":"U-value (W/m²K)", "priority":"Priority",
    "low":"Low", "medium":"Medium", "high":"High",
    "light": "Light",
    "tv": "Media device", "media": "Media", "floorArea": "Room area (m²)", "legacy":"Copy a previous opening", "areaError":"Check the room area.", "deviceExample":"TV, console, speaker…",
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
    "environment": "Environment", "movement": "Movement", "structures": "Structures",
    "meter": "Meter", "meters": "Energy", "orientation": "Orientation",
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
    "previewId":"Prévia", "pendingId":"Indica um nome para prever o ID do auxiliar",
    "another":"Adicionar outro","choose":"Selecionar entidade","size":"Área","uShort":"Valor U",
    "more":"Mais opções","expand":"Expandir tudo","collapse":"Recolher tudo",
    "ambient":"Ambiente", "activity":"Movimento e ocupação", "offline":"Sem comunicação",
    "coverLine":"Persiana da janela", "uValue":"Valor U (W/m²K)", "priority":"Prioridade",
    "low":"Baixa", "medium":"Média", "high":"Alta",
    "light": "Luz",
    "tv": "Equipamento multimédia", "media": "Multimédia", "floorArea": "Área da divisão (m²)", "legacy":"Copiar abertura anterior", "areaError":"Verifique a área da divisão.", "deviceExample":"TV, consola, coluna…",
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
    "environment": "Ambiente", "movement": "Movimento", "structures": "Estruturas",
    "meter": "Medidor", "meters": "Energia", "orientation": "Orientação",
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
  ["movement", "mdi:motion-sensor", ["occupancy","motion"]],
  ["structures", "mdi:home-outline", ["light","switch","blind","window","door"]],
  ["media", "mdi:television", ["tv"]],
  ["meters", "mdi:lightning-bolt", ["power","energy"]],

];
const normalize = text => text.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu," ").trim();
const style = `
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
.room-area,.window-fields{display:flex;align-items:end;gap:12px;flex-wrap:wrap}
.room-area{padding:0;margin:16px 0;max-width:none;border:0}
.window-fields{grid-column:1/-1}
.window-fields label,.room-area label{margin:0;min-width:0;font-size:14px;flex:1 1 155px}
.window-fields input,.window-fields select,.room-area input{width:100%;font-size:16px;height:48px}
.window-fields .legacy{flex-basis:100%}
.summary{color:var(--secondary-text-color);font-size:14px;margin:10px 0}
.line.named{align-items:start}
.named .alias,.named .picker input{display:block;height:48px;margin:0}
@media(max-width:600px){
  .named>div:first-child{display:contents}
  .named .alias{grid-row:1}
  .named .picker{grid-row:2}
}
.draft .alias{font-weight:400}.line [role=alert]:empty{display:none}
.reading{display:flex;gap:6px;align-items:baseline;flex-wrap:wrap;overflow-wrap:anywhere}
dialog{width:min(420px,92vw);padding:0;border:none;border-radius:20px;background:var(--card-background-color);color:var(--primary-text-color)}
dialog form{margin:0}dialog::backdrop{background:#0007}dialog h2{margin:0;overflow-wrap:anywhere}
form{max-width:550px;margin:20px auto}label{display:grid;gap:8px;margin:18px 0}
.line{display:grid;grid-template-columns:1fr 1.6fr;min-width:0;padding:16px 0;border-bottom:1px solid var(--divider-color)}
.line:last-child{border:0}.line>*{min-width:0}output{color:var(--primary-color);display:block;margin:5px 0}
[role=alert]{color:var(--error-color)}@media(max-width:600px){.line{grid-template-columns:1fr;gap:5px}section{padding:14px}main{padding:16px 12px 80px}}
.room-header{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:0;height:56px;padding:4px 12px 4px 4px;background:var(--card-background-color);color:var(--primary-text-color);box-shadow:inset 0 -1px var(--divider-color);position:sticky;top:0;z-index:2}
.room-header h1{margin:0 12px 0 32px;font:400 20px/32px Roboto,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.room-header button{border:0;height:48px;display:grid;place-items:center;border-radius:50%;background:transparent}
.room-header button:hover{background:var(--secondary-background-color)}
.room-header + main>[role=alert]:empty{display:none}
#room-actions{position:absolute;inset:52px 12px auto auto;margin:0;padding:4px;background:var(--card-background-color);color:inherit;border:0;border-radius:8px;box-shadow:0 3px 12px #0003}
#room-actions button{border-radius:4px;width:100%}
.room-header + main{max-width:none;padding:24px var(--ha-content-gutter,16px) 0}
.living{font:14px/20px Roboto,sans-serif;--fill:var(--input-fill-color,var(--secondary-background-color,#f2f2f2))}
.living [hidden]{display:none!important}
.living .category{border:0;border-radius:12px;padding:0 24px;margin:0 0 24px}
.living .category>h2{margin:0;font:700 20px/24px Roboto,sans-serif}
.living .toggle{display:flex;width:100%;align-items:center;justify-content:space-between;border:0;padding:24px 0}
.living .toggle ha-icon{color:var(--secondary-text-color)}
.living .toggle[aria-expanded=true] ha-icon{transform:rotate(180deg)}
.living .category:has(.toggle[aria-expanded=false])>.block{display:none}
.living .toggle[aria-expanded=true]{padding-bottom:16px}
.living .block{padding-bottom:16px}
.living .block:last-child{padding-bottom:24px}
.living .block+.block{border-top:1px solid var(--divider-color,#ddd);padding-top:24px}
.living h3{margin:0 0 8px;font:400 16px/19px Roboto,sans-serif;color:var(--secondary-text-color)}
.living .entry+.entry{margin-top:12px}
.living .fields{display:grid;grid-template-columns:var(--name,240px) minmax(0,1fr);gap:8px;align-items:start}
.living .window{grid-template-columns:var(--name,240px) minmax(140px,1fr) 80px 80px var(--choice,180px) 48px}
.living .energy,.living .power{grid-template-columns:var(--name,240px) minmax(110px,1fr) var(--choice,180px)}
.living .light{grid-template-columns:var(--name,240px) repeat(2,minmax(120px,1fr))}
.living .cover{margin-top:4px}
.living .fields>*{min-width:0;position:relative;margin:0}
.living .fields input,.living .fields select{height:56px;width:100%;border:0;border-bottom:1px solid var(--secondary-text-color,#777);border-radius:4px 4px 0 0;padding:0 16px;background:var(--fill);font:inherit}
.living .fields :is(input,select):focus{outline:none;border-bottom:2px solid var(--primary-color,#03a9f4)}
.living .field :is(input,select){padding-top:15px;text-overflow:ellipsis}
.living .field span{position:absolute;left:16px;right:4px;top:8px;pointer-events:none;font-size:10px;line-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--secondary-text-color,#666)}
.living .field:has(input:enabled:placeholder-shown:not(:focus)) span{top:18px;font-size:14px;line-height:20px}
.living .field:has(:disabled){opacity:.6;background:var(--divider-color,#ddd)}
.living .field input:disabled{background:transparent}
.living .area span,.living .picker>ha-icon{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--secondary-text-color)}
.living .picker input{padding-right:40px;text-overflow:ellipsis}
.living .picker.linked input:not(:focus){padding:0 80px 0 16px}
.living .picker.linked:has(small:not(:empty)) input:not(:focus){padding-bottom:18px}
.living .window input[type=number]{appearance:textfield;padding-inline:12px}
.living .window input::-webkit-inner-spin-button{appearance:none}
.living .area input{padding-right:48px}
.living .picker small{position:absolute;top:30px;left:16px;right:80px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;pointer-events:none;font-size:12px}
.living .picker:focus-within small{display:none}
.living .picker .clear,.living .blind-toggle{position:absolute;right:40px;top:8px;display:grid;place-items:center;background:transparent;padding:0;border:0;width:40px;height:40px}
.living .fields .blind-toggle{position:relative;right:auto;width:48px}
.living .fields button:hover{background:var(--divider-color,#eee)}
.living .results{position:absolute;z-index:5;inset:56px 0 auto;background:var(--card-background-color,#fff);box-shadow:0 4px 12px #0002;border-radius:4px}
.living .results small{position:static;display:block;white-space:normal}
.living .reading{margin-top:4px;gap:8px;align-items:center}
.living .reading output{margin:0;padding:6px 8px;border-radius:4px;color:var(--success-color,#238636);background:color-mix(in srgb,currentColor 12%,transparent)}
.living .reading .warning{color:var(--warning-color,#b65b00)}
.living .add,.living footer button{display:flex;align-items:center;justify-content:center;gap:4px;height:40px}
.living .add{margin-top:16px;width:100%;border:0;border-radius:0;color:var(--primary-color,#0288d1);background:color-mix(in srgb,currentColor 12%,transparent)}
.living footer{position:sticky;bottom:0;display:flex;align-items:center;justify-content:flex-end;gap:16px;padding:12px 0 18px;background:var(--primary-background-color,#fafafa);z-index:6}
.living footer button{border-radius:24px;padding:0 16px}
.living{container-type:inline-size}
@container(max-width:850px){.living .block{--name:160px;--choice:126px}}
@container(max-width:730px){.living .block{--name:116px;--choice:108px;overflow-x:auto}.living .fields{min-width:380px}.living .fields:is(.window,.cover){min-width:612px}.living .category{padding-inline:12px}.living .results{position:relative;inset:auto}.living .picker>ha-icon{top:28px}.living .fields:not(.window,.cover,.light,.energy,.power){min-width:300px}}
`;

class BastetHomes extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({mode:"open"});
    this.drafts = new Map();
    this.windowDrafts = new Map();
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
    const living=room?.kind==="living_room"&&!this.creating;
    this.root.innerHTML = `<style>${style}</style>`+(living?`
      <header class="room-header">
        <button id="back" aria-label="${t("rooms")}"><ha-icon icon="mdi:arrow-left"></ha-icon></button>
        <h1>${esc(room.name)}</h1>
        <button popovertarget="room-actions" aria-label="${t("more")}"><ha-icon icon="mdi:dots-vertical"></ha-icon></button>
        <div id="room-actions" popover><button data-expand="true">${t("expand")}</button><button data-expand="false">${t("collapse")}</button></div>
      </header><main>`:`<header><ha-menu-button></ha-menu-button><b>Bastet Homes</b></header>
      <main><nav><h1>${esc(this.creating?t("create"):room?.name||t("rooms"))}</h1>
      ${room||this.creating?`<button id="back">← ${t("rooms")}</button>`:""}</nav>`)+`
      <p role="alert"></p><div id="view"></div></main>`;
    if(!living) this.root.querySelector("ha-menu-button").hass=this.h;
    for(const action of this.root.querySelectorAll("[data-expand]")) action.onclick=()=>{
      for(const toggle of this.root.querySelectorAll(".toggle")){
        if(toggle.getAttribute("aria-expanded")!==action.dataset.expand) toggle.click();
      }
      action.parentElement.hidePopover();
    };
    const back=this.root.querySelector("#back");
    if(back) back.onclick=()=>{this.creating=false;this.selected=null;this.editor=null;this.retry();};
    const view=this.root.querySelector("#view");
    if(this.creating) return this.form(view);
    if(living) return this.livingDetail(view,room);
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
  livingDetail(view,room) {
    const t=k=>this.t(k);
    if(this.editor?.id!==room.id) {
      this.expanded=new Set();
      this.editor={id:room.id,area:room.floor_area??"",rows:room.properties.map(p=>({
        ...p,kind:p.kind||p.key,original:p,name:p.name||"",source:p.source||"",priority:p.priority||"low",
        window:{direction:"",glazing:null,u_value:null,blind:"",...p.window},
        showBlind:!!p.window?.blind
      }))};
    }
    const model=this.editor;
    const groups=[
      ["environment","ambient",["temperature","humidity","illuminance","co2"]],
      ["structures","structures",["window","door","light"]],
      ["meters","meters",["meter"]],["media","media",["tv"]],
      ["movement","activity",["occupancy","motion"]]
    ];
    const number=v=>v===""||v==null?null:Number(v);
    // Preserve existing helper units. Infer the type of new meters from the selected source.
    const meterTypes=["energy","power"];
    const isMeter=r=>meterTypes.includes(r.kind);
    const spare=r=>isMeter(r)&&!r.create&&r.key===r.kind&&!r.original.source&&!r.original.name;
    const payload=()=>{
      const available=new Set(model.rows.filter(spare).map(r=>r.key));
      const changes=[];
      for(const row of model.rows){
        const prev=row.original;
        const change={};
        if(row.source!==(prev.source||"")) change.source=row.source;
        if(row.kind==="light"&&(row.switch||"")!==(prev.switch||"")) change.switch=row.switch;
        if(row.kind==="window"){
          const w=row.window,old=prev.window||{};
          if(w.direction!==(old.direction||"")||w.blind!==(old.blind||"")||
             number(w.glazing)!==(old.glazing??null)||number(w.u_value)!==(old.u_value??null))
            change.window={...w,glazing:number(w.glazing),u_value:number(w.u_value)};
        }
        if(row.priority!==(prev.priority||"low")) change.priority=row.priority;
        if(row.name.trim()!==(prev.name||"")) change.name=row.name.trim();
        if(!Object.keys(change).length) continue;
        if(row.multiple&&!row.name.trim()){
          let index=1;
          const taken=new Set([...model.rows,...changes].map(r=>r.name?.toLowerCase()));
          do {change.name=t(isMeter(row)?"meter":row.kind)+" "+index++;} while(taken.has(change.name.toLowerCase()));
        }
        if(isMeter(row)&&(row.create||spare(row))){
          const key=this.h.states[row.source]?.attributes?.device_class||row.kind;
          changes.push({key,create:!available.delete(key),...change});
        }else changes.push({key:row.key,create:!!row.create,...change});
      }
      const result={room:room.id,changes};
      if(number(model.area)!==(room.floor_area??null)) result.floor_area=number(model.area);
      return result;
    };
    view.className="living";
    view.innerHTML=`<div class="groups"></div><footer hidden><span role="alert"></span>
      <button class="primary"><ha-icon icon="mdi:content-save-outline"></ha-icon>${t("save")}</button></footer>`;
    const footer=view.querySelector("footer");
    const dirty=()=>{
      const msg=payload();
      footer.hidden=!msg.changes.length&&!("floor_area" in msg)&&!view.querySelector("input:invalid");
      footer.querySelector("span").textContent="";
    };
    const field=(label,content)=>`<label class="field"><span>${esc(label)}</span>${content}</label>`;
    const fixed=(label,value)=>field(label,`<input disabled value="${esc(value)}">`);
    const numeric=(key,value,label)=>field(label,`<input name="${key}" placeholder=" " type="number" step="any" min="0" value="${esc(value)}">`);
    const picker=(key,label)=>`<div class="picker" data-field="${key}">
      <input role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-label="${esc(label)}" placeholder="${t("choose")}">
      <small></small><button class="clear" aria-label="${t("unlink")}"><ha-icon icon="mdi:close"></ha-icon></button>
      <ha-icon icon="mdi:menu-down"></ha-icon><div class="results" role="listbox" hidden></div></div>`;
    let sequence=0;
    const wire=(box,row,key)=>{
      const data=key==="blind"?row.window:row;
      const input=box.querySelector("input"), list=box.querySelector(".results");
      list.id="choices-"+sequence++;
      input.setAttribute("aria-controls",list.id);
      const sync=()=>{
        const id=data[key]||"",entity=this.h.entities?.[id],device=this.h.devices?.[entity?.device_id];
        const title=this.h.states[id]?.attributes?.friendly_name||entity?.name||id;
        const info=[entity?.platform,device?.name_by_user||device?.name].filter(Boolean).join(" · ")||(title===id?"":id);
        box.classList.toggle("linked",!!id);
        box.querySelector("small").textContent=info;
        box.querySelector(".clear").hidden=!id;
        const spec=key==="source"?row:{domain:key==="blind"?"cover":"switch",classes:[]};
        const classes=isMeter(row)&&(row.create||spare(row))?meterTypes:spec.classes;
        this.picker(box,room,{...spec,classes,source:id,display:title},choose);
      };
      const choose=id=>{
        data[key]=id;
        sync();
        dirty();
        this.updateValues();
      };
      box.querySelector(".clear").onclick=()=>choose("");
      sync();
    };
    const drawRow=(block,row)=>{
      const kind=row.kind, w=row.window;
      const el=document.createElement("div");
      el.className="entry";
      el.dataset.kind=isMeter(row)?"meter":kind;
      const directions=["","N","NE","E","SE","S","SW","W","NW"];
      const meter=isMeter(row);
      el.innerHTML=`<div class="fields ${kind}">
        ${row.multiple?field(t("name"),`<input class="alias" placeholder=" " maxlength="80" name="name" value="${esc(row.name)}">`):fixed(t("name"),t(kind))}
        ${picker("source",t(meter?"meter":kind))}
        ${kind==="light"?picker("switch",t("switch")):""}
        ${meter?field(t("priority"),`<select name="priority">${["low","medium","high"].map(v=>option(v,t(v),row.priority)).join("")}</select>`):""}
        ${kind==="window"?numeric("glazing",w.glazing,t("size"))+numeric("u_value",w.u_value,t("uShort"))+
          field(t("direction"),`<select name="direction">${directions.map((d,i)=>option(d,t("directions")[i],w.direction)).join("")}</select>`)+
          `<button class="blind-toggle" aria-label="${t("coverLine")}"></button>`:""}
        </div>
        ${kind==="window"?`<div class="fields cover">${fixed(t("coverLine"),t("blind"))}${picker("blind",t("blind"))}</div>`:""}
        <div class="reading"><output aria-label="${t(meter?"meter":kind)}"></output><small>${esc(row.entity)}</small></div>
        ${kind==="window"?`<div class="reading blind-reading" hidden><output aria-label="${t("coverLine")}"></output><small></small></div>`:""}`;
      block.append(el);
      const output=el.querySelector("output");
      output.model=row;
      for(const box of el.querySelectorAll(".picker")) wire(box,row,box.dataset.field);
      for(const input of el.querySelectorAll("[name]")){
        const target=["glazing","u_value","direction"].includes(input.name)?w:row;
        input.oninput=input.onchange=()=>{
          target[input.name]=input.value;
          dirty();
          if(input.name==="name") this.updateValues();
        };
      }
      if(kind==="window"){
        el.querySelector(".blind-reading output").windowRow=row;
        const toggle=el.querySelector(".blind-toggle"),cover=el.querySelector(".cover");
        const show=()=>{
          cover.hidden=!row.showBlind;
          toggle.setAttribute("aria-expanded",String(row.showBlind));
          toggle.innerHTML=`<ha-icon icon="mdi:${row.showBlind?"minus":"plus"}"></ha-icon>`;
        };
        toggle.onclick=()=>{row.showBlind=!row.showBlind;show();this.updateValues();};
        show();
      }
    };
    for(const [id,title,kinds] of groups){
      const section=document.createElement("section");
      section.className="category";
      section.dataset.section=id;
      section.innerHTML=`<h2><button class="toggle" aria-expanded="${this.expanded.has(id)}">${t(title)}<ha-icon icon="mdi:chevron-down"></ha-icon></button></h2>`;
      view.querySelector(".groups").append(section);
      const toggle=section.querySelector(".toggle");
      toggle.onclick=()=>{
        if(this.expanded.has(id)) this.expanded.delete(id); else this.expanded.add(id);
        toggle.setAttribute("aria-expanded",String(this.expanded.has(id)));
      };
      if(id==="structures"){
        section.insertAdjacentHTML("beforeend",`<div class="block"><h3>${t("size")}</h3><div class="fields">
          ${fixed(t("name"),t("size"))}<div class="area"><input aria-label="${t("floorArea")}" type="number" min="0" step="any" value="${esc(model.area)}"><span>m²</span></div></div></div>`);
        const area=section.querySelector(".area input");
        area.oninput=()=>{model.area=area.value;dirty();};
      }
      for(const kind of kinds){
        const rows=model.rows.filter(r=>kind==="meter"?isMeter(r)&&!spare(r):r.kind===kind);
        if(kind==="meter"&&!rows.length&&model.rows.some(spare)) rows.push(model.rows.find(spare));
        if(!rows.length) continue;
        const block=document.createElement("div");
        block.className="block";
        block.innerHTML=`<h3>${t(kind)}</h3>`;
        section.append(block);
        const entries=document.createElement("div");
        block.append(entries);
        rows.forEach(row=>drawRow(entries,row));
        if(rows[0].multiple){
          const add=document.createElement("button");
          add.className="add";
          add.innerHTML=`<ha-icon icon="mdi:plus"></ha-icon>${t("another")}`;
          add.onclick=()=>{
            const base=rows[0];
            const type=kind==="meter"?"energy":kind;
            const row={key:type,kind:type,multiple:true,create:true,original:{},source:"",name:"",
              domain:base.domain,platform:base.platform,classes:base.classes,priority:"low",window:{direction:"",blind:""}};
            model.rows.push(row);
            drawRow(entries,row);
            this.updateValues();
            entries.lastElementChild.querySelector(".alias").focus();
          };
          block.append(add);
        }
      }
    }
    footer.querySelector("button").onclick=async()=>{
      const invalid=view.querySelector("input:invalid");
      if(invalid){
        const toggle=invalid.closest("section").querySelector(".toggle");
        if(toggle.ariaExpanded==="false") toggle.click();
        invalid.reportValidity();return;
      }
      const msg=payload();
      const alert=footer.querySelector("span");
      if(msg.floor_area!=null&&msg.floor_area<=0){alert.textContent=t("areaError");return;}
      this.root.querySelector("main").inert=true;
      this.root.querySelector("header").inert=true;
      try{
        this.data=await this.call("save_living",msg);
        this.editor=null;
        const expanded=this.expanded;
        this.render();
        for(const toggle of this.root.querySelectorAll(".toggle"))
          if(expanded.has(toggle.closest("section").dataset.section)) toggle.click();
      }catch(e){
        this.root.querySelector("main").inert=false;
        this.root.querySelector("header").inert=false;
        alert.textContent=t(["invalid_name","reload_failed"].includes(e.code)?e.code:"saveError");
      }
    };
    dirty();
    this.updateValues();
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
        <div class="line${p.multiple?" named":""}${p.draft?" draft":""}" data-kind="${esc(p.kind||p.key)}"><div>
        ${p.multiple?`<input class="alias" maxlength="80" aria-label="${t("alias")} · ${labels[i]}"
          placeholder="${p.kind==="occupancy"?t("zone"):p.kind==="tv"?t("deviceExample"):t("alias")}"
          value="${esc(this.drafts.get(draftId(p))??p.name??"")}">`:`<strong>${labels[i]}</strong>`}
        ${p.draft?"":`<output data-key="${p.key}"></output><small>${esc(p.entity)}</small>`}
        ${p.multiple&&(!p.draft||p.kind==="window")?`<div class="actions"><button data-action="save" hidden>${t("save")}</button>
          ${!p.draft&&p.key!==p.kind?`<button data-action="remove">${t("remove")}</button>`:""}</div>`:""}
        <small role="alert"></small></div>
        <div class="picker"><input type="search" role="combobox" autocomplete="off" spellcheck="false"
          aria-label="${labels[i]}" aria-autocomplete="list" aria-expanded="false" aria-controls="list-${i}"
          placeholder="${t(messages.en["find_"+p.kind]?"find_"+p.kind:p.create?"next":"search")}">
          <div class="results" role="listbox" id="list-${i}" hidden></div></div>
          ${p.kind==="window"?this.windowFields(room,p,draftId(p)):""}</div>`
      ).join("")+"</section>").join("");
    this.roomArea(view.querySelector('[data-section="structures"]'),room);
    view.querySelectorAll(".line").forEach((line,i)=>{
      const p=rows[i], alias=line.querySelector(".alias"), save=line.querySelector("[data-action=save]");
      const remove=line.querySelector("[data-action=remove]");
      if(remove) remove.onclick=()=>this.confirmRemoval(room,p);
      const id=draftId(p);
      const direction=line.querySelector("[name=direction]"), glazing=line.querySelector("[name=glazing]");
      if(direction) {
        const change=()=>{
          this.windowDrafts.set(id,{direction:direction.value,glazing:glazing.value});
          save.hidden=false;
        };
        direction.onchange=glazing.oninput=change;
        const legacy=line.querySelector("[name=legacy]");
        if(legacy) legacy.onchange=()=>{
          const opening=room.openings[legacy.value];
          if(!opening) return;
          direction.value=opening.direction;
          glazing.value=opening.glazing??"";
          if(!alias.value&&opening.name){alias.value=opening.name;alias.oninput();}
          change();
        };
      }
      const submit=async source=>{
        let name=alias?.value.trim();
        const error=line.querySelector("[role=alert]");
        if(glazing&&!glazing.reportValidity()) return;
        if(source===undefined&&!name&&!direction) {error.textContent=t("invalid_name");return;}
        if((p.draft||direction)&&!name) {
          let n=1;
          do {name=t(p.kind)+" "+n++;} while(rows.some(r=>r.kind===p.kind&&r.name===name));
        }
        const named=name&&(name!==p.name||direction)&&source!=="";
        const fields={room:room.id,key:p.key};
        if(source!==undefined) fields.source=source;
        if(named) Object.assign(fields,{name,action:p.create?"add":"rename"});
        if(named&&direction) fields.window={direction:direction.value,glazing:glazing.value===""?null:glazing.valueAsNumber};
        const controls=this.root.querySelectorAll("button,input,select");
        controls.forEach(el=>el.disabled=true);
        try {
          this.data=await this.call(named?"instance":"map",fields);
          this.drafts.delete(id);
          if(named) this.windowDrafts.delete(id);
          this.render();
        } catch(e) {
          controls.forEach(el=>el.disabled=false);
          error.textContent=t(["invalid_name","reload_failed"].includes(e.code)?e.code:"saveError");
        }
      };
      if(alias) {
        alias.oninput=()=>{
          this.drafts.set(id,alias.value);
          if(save) save.hidden=!this.windowDrafts.has(id)&&alias.value.trim()===(p.name||"");
        };
        if(save) {
          save.hidden=!this.drafts.has(id)&&!this.windowDrafts.has(id);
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
  roomArea(section,room) {
    const t=this.t.bind(this), key=room.id+"/floorArea";
    const form=document.createElement("form");
    form.className="room-area";
    form.innerHTML=`<label>${t("floorArea")}<input type="number" inputmode="decimal" min="0" step="any"
      value="${esc(this.drafts.get(key)??room.floor_area??"")}"></label>
      <button class="primary">${t("save")}</button><small role="status"></small>`;
    section.querySelector("h2").after(form);
    const input=form.querySelector("input"), status=form.querySelector("small");
    input.oninput=()=>{this.drafts.set(key,input.value);status.textContent=t("unsaved");};
    form.onsubmit=async e=>{
      e.preventDefault();
      const floor_area=input.value===""?null:input.valueAsNumber;
      if(floor_area!==null && !(floor_area>0)) {status.textContent=t("areaError");return;}
      const controls=this.root.querySelectorAll("button,input,select");
      controls.forEach(el=>el.disabled=true);
      try {
        this.data=await this.call("room_area",{room:room.id,floor_area});
        this.drafts.delete(key);
        status.textContent=t("saved");
      } catch {status.textContent=t("areaError");}
      finally {controls.forEach(el=>el.disabled=false);}
    };
    const windows=room.properties.filter(p=>p.kind==="window"&&(p.source||p.name));
    const known=windows.filter(p=>Number.isFinite(p.window?.glazing));
    const sum=known.reduce((n,p)=>n+p.window.glazing,0);
    const first=section.querySelector('[data-kind="window"]');
    if(first) first.insertAdjacentHTML("beforebegin",`<div class="summary">${t("window")} × ${windows.length} ·
      ${t(known.length===windows.length?"total":"partial")} · ${known.length?sum.toLocaleString(this.h.language)+" m²":"—"}</div>`);
  }
  windowFields(room,p,id) {
    const t=this.t.bind(this), data=this.windowDrafts.get(id)??(p.draft?{}:p.window||{});
    const directions=["","N","NE","E","SE","S","SW","W","NW"];
    const previous=room.openings||[];
    return `<div class="window-fields">
      ${previous.length?`<label class="legacy">${t("legacy")}<select name="legacy">${option("","—")}
        ${previous.map((o,i)=>option(i,[o.name||t("opening")+" "+(i+1),t("directions")[directions.indexOf(o.direction)],o.glazing==null?"—":o.glazing+" m²"].join(" · "))).join("")}</select></label>`:""}
      <label>${t("direction")}<select name="direction">${directions.map((d,i)=>option(d,t("directions")[i],data.direction)).join("")}</select></label>
      <label>${t("glazing")}<input type="number" inputmode="decimal" step="any" min="0" name="glazing" value="${esc(data.glazing??"")}"></label>
    </div>`;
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
        this.windowDrafts.delete(room.id+"/"+p.kind+"/"+p.key);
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
    const saved=p.display??(current ? current+" · "+p.source : p.source);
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
      if(!query && p.source && p.display===undefined) html=`<div role="option" data-id="">${t("unlink")}</div>`;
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
    const living=this.room.kind==="living_room";
    const slug=value=>value.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase()
      .replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
    const ids=new Set(living?this.room.properties.map(p=>p.entity):[]);
    for(const item of living?this.root.querySelectorAll(".entry output"):this.room.properties) {
      const parent=item.windowRow;
      if(parent&&!parent.showBlind){
        item.parentElement.hidden=true;
        continue;
      }
      const p=parent?{
        kind:"blind",key:"blind_"+parent.key,platform:"sensor",multiple:true,
        name:parent.name,source:parent.window.blind,entity:parent.blind_entity,
        create:!parent.blind_entity,
        original:{name:parent.original.name,source:parent.original.window?.blind}
      }:living?item.model:item;
      if(living){
        const label=item.nextElementSibling;
        const name=p.name.trim();
        let text=p.entity||"";
        if(p.multiple&&(p.create||name!==(p.original.name||""))){
          text=this.t("pendingId");
          if(name){
            const platform=p.platform||p.entity?.split(".")[0]||p.domain;
            const base=platform+".bastet_"+(parent?"blind_":"")+(slug(name)||p.kind)+"_"+(this.room.helper_room||slug(this.room.name));
            let candidate=base,index=2;
            while(candidate!==p.entity&&(ids.has(candidate)||this.h.states[candidate])) candidate=base+"_"+index++;
            ids.add(candidate);
            text=this.t("previewId")+" · "+candidate;
          }
        }
        if(label.textContent!==text) label.textContent=text;
        const paired=parent||p.showBlind;
        item.parentElement.hidden=!paired&&!p.source&&!p.name&&!p.create;
        item.hidden=!paired&&!p.source;
        if(!p.source){
          item.classList.remove("warning");
          item.textContent=this.t("unassigned");
          continue;
        }
        if(!p.create) item.dataset.key=p.key;
      }
      const out=living?item:this.root.querySelector('[data-key="'+p.key+'"]');
      if(!out) continue;
      const s=this.h.states[living&&p.original.source!==p.source?p.source:p.entity];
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
      if(this.room.kind==="living_room"){
        const source=this.h.states[p.source];
        const warning=!source||!s||[source.state,s.state].some(v=>["unknown","unavailable"].includes(v))||s.attributes?.source_status==="degraded";
        out.classList.toggle("warning",warning);
        if(warning) text=this.t("offline");
      }
      if(out.textContent!==text) out.textContent=text;
    }
  }
}
if(!customElements.get("bastet-homes-panel")) customElements.define("bastet-homes-panel",BastetHomes);
