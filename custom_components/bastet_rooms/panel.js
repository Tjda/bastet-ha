const messages = {
  "en": {
    "now":"Now","day":"Today","month":"This month","year":"This year",
    "roomTotal":"Room total","history":"Monthly room consumption","includeUsage":"Include in room total",
    "estimated":"Estimated from power","notCounted":"Excluded from consumption total",
    "partialUsage":"Partial readings. One or more sources are unavailable.",
    "noWatts":"Link a power sensor (W) to see current usage.","noHistory":"No readings yet",
    "open_cover":"Open", "stop_cover":"Stop", "close_cover":"Close",
    "overview":"Overview","configuration":"Configuration","noReadings":"No devices linked yet","startMapping":"Open Configuration to link the first device in this room.","savedOnly":"Showing saved settings. Return to Configuration to save your changes.",
    "outlet":"Outlets", "turnOn":"Turn on", "turnOff":"Turn off", "controlError":"The device did not accept the command.",
    "previousLinks":"Previous standalone links",
    "previewId":"Preview", "pendingId":"Enter a name to preview the helper ID",
    "another":"Add another","choose":"Select an entity","size":"Size","uShort":"U-value",
    "more":"More options","expand":"Expand all","collapse":"Collapse all",
    "ambient":"Ambient", "activity":"Movement and occupancy", "offline":"No communication", "receiving":"Receiving data",
    "coverLine":"Window blind", "uValue":"U-value (W/m²K)", "priority":"Priority",
    "low":"Low", "medium":"Medium", "high":"High",
    "light": "Light", "lights":"Lights", "presence":"Presence", "socket":"Outlet",
    "calendarYear":"Year","monthlyMean":"Monthly average","annualSum":"Total recorded","missingMonths":"— No data",
    "tv": "Media device", "media": "Media", "floorArea": "Room area (m²)", "legacy":"Copy a previous opening", "areaError":"Check the room area.", "deviceExample":"TV, console, speaker…",
    "switch": "Switch",
    "switchOn": "On",
    "switchOff": "Off",
    "find_light": "Search lights…",
    "find_switch": "Search switches…",
    "find_tv": "Search TVs, consoles and players…",
    "find_blind": "Search covers…",
    "blind": "Blind", "blinds":"Blinds",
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
    "now":"Agora","day":"Hoje","month":"Este mês","year":"Este ano",
    "roomTotal":"Total da divisão","history":"Consumo mensal da divisão","includeUsage":"Incluir no total da divisão",
    "estimated":"Estimativa baseada na potência","notCounted":"Excluído do total de consumo",
    "partialUsage":"Leituras parciais. Há fontes indisponíveis.",
    "noWatts":"Associa um sensor de potência (W) para ver o consumo atual.","noHistory":"Ainda sem leituras",
    "open_cover":"Abrir", "stop_cover":"Parar", "close_cover":"Fechar",
    "overview":"Visão geral","configuration":"Configuração","noReadings":"Ainda não há dispositivos associados","startMapping":"Abre a Configuração para associar o primeiro dispositivo desta divisão.","savedOnly":"Estás a ver os dados guardados. Volta à Configuração para guardar as alterações.",
    "outlet":"Tomadas", "turnOn":"Ligar", "turnOff":"Desligar", "controlError":"O dispositivo não aceitou o comando.",
    "previousLinks":"Associações independentes anteriores",
    "previewId":"Prévia", "pendingId":"Indica um nome para prever o ID do auxiliar",
    "another":"Adicionar outro","choose":"Selecionar entidade","size":"Área","uShort":"Valor U",
    "more":"Mais opções","expand":"Expandir tudo","collapse":"Recolher tudo",
    "ambient":"Ambiente", "activity":"Movimento e ocupação", "offline":"Sem comunicação", "receiving":"A receber dados",
    "coverLine":"Persiana da janela", "uValue":"Valor U (W/m²K)", "priority":"Prioridade",
    "low":"Baixa", "medium":"Média", "high":"Alta",
    "light": "Luz", "lights":"Luzes", "presence":"Presença", "socket":"Tomada",
    "calendarYear":"Ano","monthlyMean":"Média mensal","annualSum":"Total registado","missingMonths":"— Sem dados",
    "tv": "Equipamento multimédia", "media": "Multimédia", "floorArea": "Área da divisão (m²)", "legacy":"Copiar abertura anterior", "areaError":"Verifique a área da divisão.", "deviceExample":"TV, consola, coluna…",
    "switch": "Interruptor",
    "switchOn": "Ligado",
    "switchOff": "Desligado",
    "find_light": "Pesquisar luzes…",
    "find_switch": "Pesquisar interruptores…",
    "find_tv": "Pesquisar TVs, consolas e leitores…",
    "find_blind": "Pesquisar persianas…",
    "blind": "Persiana", "blinds":"Persianas",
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
const normalize = text => text.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu," ").trim();
const roomGroups=[
      ["environment","ambient",["temperature","humidity","illuminance","co2"]],
      ["structures","structures",["window","door","light"]],
      ["meters","meters",["meter","switch"]],["media","media",["tv"]],
      ["movement","activity",["occupancy","motion"]]
    ];
const style = `
:host{display:block;height:100%;overflow:auto;background:var(--primary-background-color);color:var(--primary-text-color);font:16px Roboto,system-ui,sans-serif}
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
.room-editor .picker .clear ha-icon{color:var(--primary-text-color,inherit)}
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
.room-editor{font:14px/20px Roboto,sans-serif;--fill:var(--input-fill-color,var(--secondary-background-color,#f2f2f2))}
.room-editor [hidden]{display:none!important}
.room-editor .category{border:0;border-radius:12px;padding:0 24px;margin:0 0 24px}
.room-editor .category>h2{margin:0;font:700 20px/24px Roboto,sans-serif}
.room-editor .toggle{display:flex;width:100%;align-items:center;justify-content:space-between;border:0;padding:24px 0}
.room-editor .toggle ha-icon{color:var(--secondary-text-color)}
.room-editor .toggle[aria-expanded=true] ha-icon{transform:rotate(180deg)}
.room-editor .category:has(.toggle[aria-expanded=false])>.block{display:none}
.room-editor .toggle[aria-expanded=true]{padding-bottom:16px}
.room-editor .block{padding-bottom:16px}
.room-editor .block:last-child{padding-bottom:24px}
.room-editor .block+.block{border-top:1px solid var(--divider-color,#ddd);padding-top:24px}
.room-editor h3{margin:0 0 8px;font:400 16px/19px Roboto,sans-serif;color:var(--secondary-text-color)}
.room-editor .entry+.entry{margin-top:12px}
.room-editor .fields{display:grid;grid-template-columns:var(--name,240px) minmax(0,1fr);gap:8px;align-items:start}
.room-editor .window{grid-template-columns:var(--name,240px) minmax(140px,1fr) 80px 80px var(--choice,180px) 48px}
.room-editor .door,.room-editor .energy,.room-editor .power{grid-template-columns:var(--name,240px) minmax(110px,1fr) var(--choice,180px)}
.room-editor .light{grid-template-columns:var(--name,240px) repeat(2,minmax(120px,1fr))}
.room-editor .cover{margin-top:4px}
.room-editor .fields>*{min-width:0;position:relative;margin:0}
.room-editor .fields input,.room-editor .fields select{height:56px;width:100%;border:0;border-bottom:1px solid var(--secondary-text-color,#777);border-radius:4px 4px 0 0;padding:0 16px;background:var(--fill);font:inherit}
.room-editor .fields :is(input,select):focus{outline:none;border-bottom:2px solid var(--primary-color,#03a9f4)}
.room-editor .field :is(input,select){padding-top:15px;text-overflow:ellipsis}
.room-editor .field span{position:absolute;left:16px;right:4px;top:8px;pointer-events:none;font-size:10px;line-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--secondary-text-color,#666)}
.room-editor .field:has(input:enabled:placeholder-shown:not(:focus)) span{top:18px;font-size:14px;line-height:20px}
.room-editor .field:has(:disabled){opacity:.6;background:var(--divider-color,#ddd)}
.room-editor .field input:disabled{background:transparent}
.room-editor .area span,.room-editor .picker>ha-icon{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--secondary-text-color)}
.room-editor .picker input{padding-right:40px;text-overflow:ellipsis}
.room-editor .picker.linked input:not(:focus){padding:0 80px 0 16px}
.room-editor .picker.linked:has(small:not(:empty)) input:not(:focus){padding-bottom:18px}
.room-editor .window input[type=number]{appearance:textfield;padding-inline:12px}
.room-editor .window input::-webkit-inner-spin-button{appearance:none}
.room-editor .area input{padding-right:48px}
.room-editor .picker small{position:absolute;top:30px;left:16px;right:80px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;pointer-events:none;font-size:12px}
.room-editor .picker:focus-within small{display:none}
.room-editor .picker .clear,.room-editor .blind-toggle{position:absolute;right:40px;top:8px;display:grid;place-items:center;background:transparent;padding:0;border:0;width:40px;height:40px}
.room-editor .fields .blind-toggle{position:relative;right:auto;width:48px}
.room-editor .fields button:hover{background:var(--divider-color,#eee)}
.room-editor .results{position:absolute;z-index:5;inset:56px 0 auto;background:var(--card-background-color,#fff);box-shadow:0 4px 12px #0002;border-radius:4px}
.room-editor .results small{position:static;display:block;white-space:normal}
.room-editor .reading{margin-top:4px;gap:8px;align-items:center}
.room-editor .reading output{margin:0;padding:6px 8px;border-radius:4px;color:var(--success-color,#238636);background:color-mix(in srgb,currentColor 12%,transparent)}
.room-editor .reading .warning{color:var(--warning-color,#b65b00)}
.room-editor .power-control{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px}
.room-editor .power-control button{display:flex;align-items:center;gap:6px;border:0;padding:4px 8px;color:var(--primary-text-color)}
.room-editor .power-control [aria-checked=true] ha-icon{color:var(--primary-color)}
.room-editor .add,.room-editor footer button{display:flex;align-items:center;justify-content:center;gap:4px;height:40px}
.room-editor .add{margin-top:16px;width:100%;border:0;border-radius:0;color:var(--primary-color,#0288d1);background:color-mix(in srgb,currentColor 12%,transparent)}
.room-editor footer{position:sticky;bottom:0;display:flex;align-items:center;justify-content:flex-end;gap:16px;padding:12px 0 18px;background:var(--primary-background-color,#fafafa);z-index:6}
.room-editor footer button{border-radius:24px;padding:0 16px}
.room-editor{container-type:inline-size}
@container(max-width:850px){.room-editor .block{--name:160px;--choice:126px}}
@container(max-width:730px){.room-editor .block{--name:116px;--choice:108px;overflow-x:auto}.room-editor .fields{min-width:380px}.room-editor .fields:is(.window,.cover){min-width:612px}.room-editor .category{padding-inline:12px}.room-editor .results{position:relative;inset:auto}.room-editor .picker>ha-icon{top:28px}.room-editor .fields:not(.window,.cover,.light,.energy,.power,.door){min-width:300px}}
.room-header{grid-template-columns:48px minmax(0,1fr) auto 48px}
.room-modes{display:flex;gap:4px;margin-right:12px}
.room-modes button{height:40px;padding:0 16px;border-radius:20px;font-size:14px;font-weight:500;color:var(--secondary-text-color)}
.room-modes button[aria-pressed=true]{color:var(--primary-color);background:color-mix(in srgb,currentColor 12%,transparent)}
.room-modes button.pending::after{content:"";position:absolute;right:4px;top:6px;border-radius:50%;width:7px;height:7px;background:var(--warning-color,#ed9400)}
.room-modes button{position:relative}
.overview-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start;padding-bottom:24px}
.highlights,.device-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(18%,1fr));gap:8px;margin-bottom:16px}
.highlights:empty,.device-grid:empty{display:none}
.zone-list{width:min(360px,92vw);padding:8px 18px;border:1px solid var(--divider-color,#ddd);border-radius:12px;background:var(--card-background-color,#fff);color:var(--primary-text-color);box-shadow:0 6px 24px #0002}
.zone-list::backdrop{background:#0003}
.zone-list .summary-row:first-child{border:0}
.metric{display:flex;flex-direction:column;justify-content:space-between;aspect-ratio:202/120;width:100%;min-height:110px;max-height:160px;padding:8px 16px 16px;text-align:left;background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#0002);border-radius:var(--ha-border-radius-lg,12px)}
.metric:hover{background:var(--secondary-background-color)}
.metric span{display:flex;align-items:center;justify-content:space-between;gap:4px;width:100%;color:var(--secondary-text-color,#5e5e5e);font:500 16px/40px Roboto,sans-serif}
.metric ha-icon{flex:none;--mdc-icon-size:24px}
.metric output{display:flex;align-items:baseline;gap:4px;flex-wrap:wrap;font:400 28px/33.6px Roboto,sans-serif;max-width:100%;margin:0;color:inherit;overflow-wrap:anywhere}
.metric output small{font:400 16px/19.2px Roboto,sans-serif}
.overview .energy-title{display:flex;align-items:center;gap:12px;padding:18px 0}
.overview .group-icon{color:var(--secondary-text-color);flex:none}
.metric output.warning{font-size:15px;color:var(--warning-color,#bf7200)}
.overview .toggle .group-icon{margin-right:12px}
.overview .toggle ha-icon:last-child{margin-left:auto}
.overview .toggle[aria-expanded=true] .group-icon{transform:none}
.overview-grid>section:last-child:nth-child(odd){grid-column:1/-1}
.overview .inspect:has(output.active) ha-icon{color:var(--accent)}
.overview .floor-area{margin:0 0 16px}
@container(max-width:780px){
  .highlights,.device-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .metric{padding:6px 12px 12px}
  .metric span{font-size:14px}
  .metric:last-child:nth-child(odd){grid-column:1/-1;aspect-ratio:auto}
}
.overview section{border:0;border-radius:12px;padding:0 20px}
.overview h2{margin:0;font:600 18px/24px Roboto,sans-serif}
.overview .toggle,.overview .toggle[aria-expanded=true]{padding:18px 0;min-height:60px}
.overview .summary-row{display:flex;align-items:center;gap:8px;min-width:0;border-top:1px solid var(--divider-color,#ddd)}
.overview .blind-row{flex-wrap:wrap;row-gap:0}
.overview .blind-row .inspect{flex:1 1 155px}
.overview .cover-actions{display:flex;gap:2px;align-items:center;margin-left:auto}
.overview .cover-actions button{display:grid;place-items:center;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:transparent}
.overview .cover-actions button:enabled:hover{background:var(--fill)}
.overview .cover-actions button:disabled{opacity:.35}
.overview .blind-row [role=alert]:not(:empty){width:100%;padding-bottom:8px}
.overview .inspect{display:flex;align-items:center;gap:12px;flex:1;min-width:0;text-align:left;background:transparent;border:0;padding:14px 0;opacity:1;font-size:16px;overflow-wrap:anywhere}
.overview .inspect:disabled{cursor:default}
.overview .inspect span{min-width:0}
.overview .inspect output{flex-shrink:0;max-width:48%}
.overview .inspect ha-icon{color:var(--secondary-text-color);flex:none}
.overview .inspect small{font-size:12px}
.overview .inspect output{color:var(--primary-text-color);margin:0 0 0 auto;text-align:right;font-size:14px;font-weight:500}
.overview .inspect output.warning{color:var(--warning-color,#cc7000)}
.overview .inspect output.active,.overview .inspect:enabled:hover ha-icon{color:var(--primary-color)}
.overview .power-control{margin:0;max-width:45%;justify-content:end}
.overview .power-control button{padding:0;justify-content:center;min-height:44px;width:44px;position:relative;background:transparent}
.overview .power-control button ha-icon{display:none}
.overview .power-control button::before{content:"";width:40px;height:24px;border-radius:20px;background:var(--secondary-text-color,#777)}
.overview .power-control button::after{content:"";position:absolute;left:6px;top:calc(50% - 8px);width:16px;height:16px;border-radius:50%;background:var(--card-background-color,#fff)}
.overview .power-control button[aria-checked=true]::before{background:var(--primary-color,#008bcc)}
.overview .power-control button[aria-checked=true]::after{transform:translateX(16px)}
.overview .power-control button span,.overview .power-control small:not([role=alert]){display:none}
.overview .device-grid{grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));grid-auto-rows:1fr}
.overview .device-grid .summary-row{border:1px solid var(--divider-color,#0002);border-radius:12px;background:var(--card-background-color);display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:0;min-width:0}
.device-grid .summary-row .inspect{flex:1;flex-direction:column;justify-content:center;text-align:center;gap:6px;padding:14px 6px 6px;font-size:15px;font-weight:500}
.device-grid .inspect output{margin:0;text-align:center;max-width:100%;color:var(--secondary-text-color);font-size:13px}
.device-grid .inspect ha-icon{--mdc-icon-size:28px}
.overview .device-grid .power-control,.overview .device-grid .cover-actions{margin:0 auto 6px;max-width:100%;justify-content:center}
.device-grid .native-tile{min-width:0;display:grid}
@container(max-width:500px){.overview .device-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.overview .empty{padding:40px 16px}
.overview .notice{margin:0 0 16px}
.usage{container-type:inline-size;padding-bottom:16px}
.overview-grid>:is([data-section=meters],[data-section=structures]){grid-column:1/-1;min-width:0}
.usage table{width:100%;border-spacing:0;font-variant-numeric:tabular-nums;font-size:15px}
.usage th,.usage td{padding:10px 14px;text-align:right;white-space:nowrap}
.usage th:first-child{text-align:left;white-space:normal;overflow-wrap:anywhere}
.usage thead th{font-weight:500;font-size:13px;color:var(--secondary-text-color);background:var(--fill)}
.usage tr>:first-child{border-radius:10px 0 0 10px}
.usage tr>:last-child{border-radius:0 10px 10px 0}
.usage tbody th{display:flex;align-items:center;gap:12px;min-height:64px;font-weight:500}
.usage tbody ha-icon{color:var(--secondary-text-color);flex:none}
.usage tbody tr+tr>*{border-top:1px solid var(--divider-color,#ddd);border-radius:0}
.usage tbody tr:hover{background:var(--fill)}
.usage [data-period=now]{font-weight:600}
.usage tfoot>*{background:color-mix(in srgb,var(--primary-color,#039be5) 9%,transparent);font-weight:600}
.usage tfoot td,.usage tfoot th{padding-block:16px}
.usage .coverage:not(:empty){margin-top:10px}
@container(max-width:800px){
 .usage table,.usage tbody,.usage tfoot{display:block}
 .usage thead{position:absolute;clip-path:inset(100%);width:1px;overflow:hidden}
 .usage tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-items:center;padding:8px 0;border-radius:12px}
 .usage tbody tr+tr{border-top:1px solid var(--divider-color,#ddd)}
 .usage tbody tr+tr>*{border:0}
 .usage tr th:first-child{grid-column:1/-1;min-height:40px;padding:4px 8px}
 .usage tr [data-period]{padding:6px 8px;text-align:left;font-size:14px;white-space:normal;overflow-wrap:anywhere}
 .usage [data-period]::before{content:attr(data-label);display:block;font-size:12px;color:var(--secondary-text-color);font-weight:400}
}
@container(max-width:490px){.usage tr [data-period]{grid-column:span 2}}
.usage .history{margin-top:14px;border-top:1px solid var(--divider-color,#ddd);padding-top:12px}
.history-head,.history-stats{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.history summary{cursor:pointer;font-size:16px;font-weight:500;padding:8px 0}
.history:not([open])>:not(summary){display:none}
.history-head{justify-content:flex-end}
.history select{padding:8px 12px;max-width:min(240px,65%)}
.history-stats{margin-top:16px;gap:6px 20px;font-size:13px;color:var(--secondary-text-color)}
.history-stats b{color:var(--primary-text-color)}
.history-stats span:nth-child(3){margin-left:auto}
.months{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;margin-top:18px}
.month-bar{display:grid;grid-template-rows:1fr 84px auto;align-items:end;gap:6px;text-align:center;font-size:13px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.month-bar i{display:flex;align-items:end;justify-self:center;width:min(34px,75%);height:100%;background:var(--fill);border-radius:6px}
.month-bar b{width:100%;background:var(--primary-color);border-radius:inherit}
.month-bar span:last-child{color:var(--secondary-text-color);text-transform:capitalize}
@container(max-width:820px){.months{grid-template-columns:repeat(6,minmax(0,1fr));row-gap:16px}.month-bar{grid-template-rows:1fr 54px auto}}
@container(max-width:500px){.months{grid-template-columns:repeat(4,minmax(0,1fr))}.history-stats span:nth-child(3){margin-left:0}}
.room-editor .usage-option{display:flex;align-items:center;margin:10px 0;gap:8px;color:var(--secondary-text-color);cursor:pointer}
.usage-option input{width:18px;height:18px;accent-color:var(--primary-color)}
@container(max-width:780px){.overview-grid{grid-template-columns:1fr}.overview section{padding:0 14px}}
@media(max-width:680px){.room-header{grid-template-columns:48px minmax(0,1fr) 48px;height:auto;grid-template-rows:48px 48px}.room-header h1{margin-left:8px}.room-modes{grid-area:2/1/3/-1;justify-content:center;margin:0}.room-header + main{padding-top:16px}}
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
    const editing=!!room&&!this.creating;
    this.root.innerHTML = `<style>${style}</style>`+(editing?`
      <header class="room-header">
        <button id="back" aria-label="${t("rooms")}"><ha-icon icon="mdi:arrow-left"></ha-icon></button>
        <h1>${esc(room.name)}</h1>
        <div class="room-modes">${["overview","configuration"].map(mode=>
          `<button data-mode="${mode}" aria-pressed="${this.mode===mode}" class="${mode==="configuration"&&this.editor?.dirty?"pending":""}">${t(mode)}</button>`).join("")}</div>
        <button popovertarget="room-actions" aria-label="${t("more")}"><ha-icon icon="mdi:dots-vertical"></ha-icon></button>
        <div id="room-actions" popover><button data-expand="true">${t("expand")}</button><button data-expand="false">${t("collapse")}</button></div>
      </header><main>`:`<header><ha-menu-button></ha-menu-button><b>Bastet Homes</b></header>
      <main><nav><h1>${esc(this.creating?t("create"):room?.name||t("rooms"))}</h1>
      ${room||this.creating?`<button id="back">← ${t("rooms")}</button>`:""}</nav>`)+`
      <p role="alert"></p><div id="view"></div></main>`;
    if(!editing) this.root.querySelector("ha-menu-button").hass=this.h;
    for(const action of this.root.querySelectorAll("[data-expand]")) action.onclick=()=>{
      for(const toggle of this.root.querySelectorAll(".toggle")){
        if(toggle.getAttribute("aria-expanded")!==action.dataset.expand) toggle.click();
      }
      action.parentElement.hidePopover();
    };
    for(const button of this.root.querySelectorAll("[data-mode]")) button.onclick=()=>{
      if(this.mode===button.dataset.mode) return;
      this.mode=button.dataset.mode;
      this.scrollTop=0;
      this.render();
      this.root.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    };
    const back=this.root.querySelector("#back");
    if(back) back.onclick=()=>{this.creating=false;this.selected=null;this.editor=null;this.retry();};
    const view=this.root.querySelector("#view");
    if(this.creating) return this.form(view);
    if(room) return this.mode==="overview"?this.overview(view,room):this.detail(view,room);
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
      view.querySelectorAll("button").forEach(b=>b.onclick=()=>{this.selected=b.dataset.room;this.mode="overview";this.folded=new Set();this.scrollTop=0;this.render();});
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
        this.mode="configuration";this.folded=new Set();
        this.creating=false;
        await this.retry();
      } catch {
        btn.disabled=false;
        this.root.querySelector("[role=alert]").textContent=t("invalidRoom");
      }
    };
  }
  overview(view,room){
    const t=k=>this.t(k);
    const icons={temperature:"thermometer",humidity:"water-percent",illuminance:"white-balance-sunny",
      co2:"molecule-co2",window:"window-closed",door:"door",blind:"blinds",light:"lightbulb-outline",
      switch:"power-socket-eu",wall:"light-switch",tv:"television",power:"flash",energy:"meter-electric-outline",
      motion:"motion-sensor",occupancy:"account-outline",area:"floor-plan"};
    const rows=[];
    const linkedSwitches=new Set(room.properties.filter(p=>(p.kind||p.key)==="light"&&p.source).map(p=>p.switch));
    for(const p of room.properties){
      const kind=p.kind||p.key;
      if(kind==="switch"&&linkedSwitches.has(p.source)) continue;
      const name=p.name||t(kind);
      if(p.source) rows.push({...p,kind,name});
      if(kind==="window"&&p.window?.blind) rows.push({
        name,kind:"blind",entity:p.blind_entity,source:p.window.blind,cover_control:p.cover_control
      });
    }
    view.className="overview room-editor";
    if(this.editor?.dirty) view.insertAdjacentHTML("beforeend",`<p class="notice">${t("savedOnly")}</p>`);
    const grid=document.createElement("div");
    grid.className="overview-grid";
    view.append(grid);
    const highlights=document.createElement("div");
    highlights.className="highlights";
    grid.before(highlights);
    for(const kind of ["temperature","co2","humidity","illuminance","occupancy"]){
      const matches=rows.filter(r=>r.kind===kind);
      const row=matches[0];
      if(!row) continue;
      const tile=document.createElement("button");
      tile.className="metric";
      tile.dataset.metric=kind;
      tile.innerHTML=`<span>${t(kind)}<ha-icon icon="mdi:${icons[kind]}"></ha-icon></span><output></output>`;
      const out=tile.querySelector("output");
      tile.refresh=()=>{
        if(kind==="occupancy"){
          const states=matches.map(zone=>{
            const sensor=this.h.states[zone.entity];
            if(!["on","off"].includes(this.h.states[zone.source]?.state)||
                sensor?.attributes?.source_status==="degraded") return null;
            return sensor?.state;
          });
          const status=states.includes("on")?"occupied":states.every(v=>v==="off")?"clear":"offline";
          out.classList.toggle("warning",status==="offline");
          if(out.textContent!==t(status)) out.textContent=t(status);
          return;
        }
        const s=this.h.states[row.entity];
        this.updateReading(out,row);
        const unit=s?.attributes?.unit_of_measurement;
        if(!unit||out.classList.contains("warning")) return;
        const formatted=out.textContent.trim();
        if(!formatted.endsWith(unit)) return;
        out.textContent=formatted.slice(0,-unit.length).trim();
        const suffix=document.createElement("small");
        suffix.textContent=unit;
        out.append(suffix);
      };
      tile.onclick=()=>this.dispatchEvent(new CustomEvent("hass-more-info",{
        detail:{entityId:row.entity},bubbles:true,composed:true
      }));
      highlights.append(tile);
    }
    const devices=document.createElement("div");
    devices.className="device-grid";
    grid.before(devices);
    const meters=rows.filter(r=>["power","energy"].includes(r.kind));
    const groups=[
      ["devices","",["light","tv","blind"]],
      ["meters","meters",["energy","power","switch"],"flash","#e9a00c"],
      ["movement","activity",["occupancy","motion"],"motion-sensor","#17ad85"],
      ["structures","structures",["window","door"],"home-outline","#2596dc"]
    ];
    for(const [id,title,kinds,icon,color] of groups){
      const matches=kinds.flatMap(kind=>rows.filter(row=>row.kind===kind));
      if(!matches.length) continue;
      const card=document.createElement("section");
      card.dataset.section=id;
      card.style.setProperty("--accent",color);
      if(id==="meters"){
        card.innerHTML=`<h2 class="energy-title" tabindex="-1"><ha-icon class="group-icon" icon="mdi:flash"></ha-icon>${t(title)}</h2><div class="readings"></div>`;
        grid.append(card);
        this.addUsage(card.querySelector(".readings"),room,meters,matches.filter(r=>r.kind==="switch"));
        continue;
      }
      let body=devices;
      const occupancy=id==="movement"&&highlights.querySelector('[data-metric="occupancy"]');
      if(occupancy){
        if(matches.length===1) continue;
        body=document.createElement("div");
        body.className="zone-list";
        body.popover="auto";
        body.setAttribute("aria-label",t("activity"));
        view.append(body);
        occupancy.onclick=null;
        occupancy.popoverTargetElement=body;
      }else if(id!=="devices"){
        const collapsed=this.folded.has(id);
        card.innerHTML=`<h2><button class="toggle" aria-expanded="${!collapsed}"><ha-icon class="group-icon" icon="mdi:${icon}"></ha-icon>${t(title)}<ha-icon icon="mdi:chevron-down"></ha-icon></button></h2><div class="readings"></div>`;
        body=card.querySelector(".readings");
        const toggle=card.querySelector("button");
        body.hidden=collapsed;
        toggle.onclick=()=>{
          body.hidden=!body.hidden;
          toggle.setAttribute("aria-expanded",String(!body.hidden));
          if(body.hidden) this.folded.add(id); else this.folded.delete(id);
        };
        grid.append(card);
      }
      for(const row of matches){
        const line=document.createElement("div");
        line.className="summary-row";
        const type=t(row.kind==="switch"?"outlet":row.kind);
        const info=id==="devices"||row.name===type||row.kind==="area"?"":type;
        line.innerHTML=`<button class="inspect"><ha-icon icon="mdi:${icons[row.kind]}"></ha-icon>
          <span>${esc(row.name)}${info?`<small>${esc(info)}</small>`:""}</span><output></output></button>`;
        const button=line.querySelector(".inspect"),out=line.querySelector("output");
        const detailId=row.kind==="blind"?row.cover_control||row.source:row.entity;
        if(detailId) button.onclick=()=>this.dispatchEvent(new CustomEvent("hass-more-info",{
          detail:{entityId:detailId},bubbles:true,composed:true
        }));
        else button.disabled=true;
        if(row.value) out.textContent=row.value;
        else out.reading=row;
        if(row.control) this.addPower(line,{...row,original:row},room,"control");
        else if(row.kind==="light"&&row.wall_control) this.addPower(line,{...row,original:row},room,"wall_control");
        if(row.kind==="blind"&&row.cover_control) this.addCover(line,row,room);
        body.append(line);
        if(id==="devices"){
          line.dataset.kind=row.kind;
          this.mountDeviceTile(line,row,icons[row.kind],room);
        }
      }
    }
    if(room.floor_area!=null){
      const area=document.createElement("small");
      area.className="floor-area";
      area.textContent=t("size")+" · "+room.floor_area.toLocaleString(this.h.language)+" m²";
      view.append(area);
    }
    if(!grid.children.length&&!devices.children.length&&!highlights.children.length&&room.floor_area==null){
      view.innerHTML=`<section class="empty"><ha-icon icon="mdi:home-outline"></ha-icon><h2>${t("noReadings")}</h2><p>${t(this.editor?.dirty?"savedOnly":"startMapping")}</p><button class="primary">${t("configuration")}</button></section>`;
      view.querySelector("button").onclick=()=>this.root.querySelector('[data-mode="configuration"]').click();
    }
    this.updateValues();
  }
  async mountDeviceTile(line,row,icon,room){
    const cover=row.kind==="blind";
    const entity=cover?row.cover_control:row.control;
    if(!entity||!window.loadCardHelpers) return;
    try{
      const helpers=await window.loadCardHelpers();
      const attrs=this.h.states[entity]?.attributes;
      if(!line.isConnected||attrs?.source_entity!==row.source||attrs.room_id!==room.id) return;
      const tile=helpers.createCardElement({
        type:"tile",entity,name:row.name,icon:"mdi:"+icon,vertical:true,
        color:"primary",tap_action:{action:"more-info"},
        icon_tap_action:{action:cover?"more-info":"toggle"},
        features:[{type:cover?"cover-open-close":"toggle"}]
      });
      if(tile.localName!=="hui-tile-card") return;
      tile.hass=this.h;
      tile.classList.add("native-tile");
      line.replaceWith(tile);
    }catch{
      // Keep the built-in controls if the HA card helpers are unavailable.
    }
  }
  addUsage(body,room,meters,outlets){
    const t=k=>this.t(k);
    const periods=["day","month","year"];
    const state=id=>this.h.states[id];
    const number=new Intl.NumberFormat(this.h.language,{maximumFractionDigits:3});
    const format=(v,unit="kWh")=>v==null||!Number.isFinite(Number(v))?"—":number.format(Number(v))+" "+unit;
    const columns=["now",...periods];
    body.classList.add("usage");
    body.innerHTML=`<table aria-label="${t("meters")}"><thead><tr><th scope="col">${t("socket")}</th>
      ${columns.map(k=>`<th scope="col">${t(k)}</th>`).join("")}</tr></thead>
      <tbody></tbody><tfoot></tfoot></table><small class="coverage"></small>`;
    const device=r=>r.source_device||this.h.entities?.[r.source]?.device_id;
    const boxes=[];
    const append=(row,usage,total=false)=>{
      const tr=document.createElement("tr");
      tr.innerHTML=`<th scope="row">${total?"":'<ha-icon icon="mdi:'+(row.kind==="switch"?"power-socket-eu":"flash")+'"></ha-icon>'}
        <span>${esc(row.name)}<small></small></span></th>
        ${columns.map(k=>`<td data-label="${t(k)}" data-period="${k}"></td>`).join("")}`;
      body.querySelector(total?"tfoot":"tbody").append(tr);
      boxes.push({tr,usage});
    };
    for(const outlet of outlets){
      const id=device(outlet);
      const linked=id&&outlets.filter(o=>device(o)===id).length===1?meters.filter(m=>device(m)===id):[];
      const unique=kind=>{
        const found=linked.filter(m=>m.kind===kind);
        return found.length===1?found[0]:null;
      };
      const power=unique("power"),energy=unique("energy");
      append(outlet,{...(energy||power)?.usage,now:power?.entity});
    }
    if(room.usage&&meters.length) append({name:t("roomTotal")},room.usage,true);
    const history=document.createElement("details");
    history.className="history";
    history.innerHTML=`<summary>${t("history")} (kWh)</summary><div class="history-head">
      <select class="year-picker" aria-label="${t("calendarYear")}"></select></div>
      <div class="months"></div><div class="history-stats"></div>`;
    body.append(history);
    const yearPicker=history.querySelector("select");
    const chart=history.querySelector(".months"),stats=history.querySelector(".history-stats");
    const monthName=new Intl.DateTimeFormat(this.h.language,{month:"short"});
    let previous,previousYears;
    body.refresh=()=>{
      const info=state(room.usage?.month)?.attributes;
      const notes=[];
      if(info?.partial) notes.push(t("partialUsage"));
      if(meters.length&&!meters.some(m=>m.kind==="power"&&m.include!==false)) notes.push(t("noWatts"));
      const coverage=body.querySelector(".coverage");
      if(coverage.textContent!==notes.join(" ")) coverage.textContent=notes.join(" ");
      for(const {tr,usage} of boxes){
        for(const target of tr.querySelectorAll("[data-period]")){
          const key=target.dataset.period;
          const text=format(state(usage[key])?.state,key==="now"?"W":"kWh");
          if(target.textContent!==text) target.textContent=text;
        }
        const meta=state(usage.month)?.attributes;
        const label=tr.querySelector("small");
        const note=[meta?.estimated?t("estimated"):"",meta?.included===false?t("notCounted"):""].filter(Boolean).join(" · ");
        if(label.textContent!==note) label.textContent=note;
      }
      if(!history.open) return;
      const months=info?.months||{};
      const years=[...new Set(Object.keys(months).map(k=>k.slice(0,4)))].sort().reverse();
      if(!years.length) years.push(String(new Date().getFullYear()));
      if(previousYears!==years.join()){
        const selected=yearPicker.value;
        yearPicker.innerHTML=years.map(y=>option(y,y,selected)).join("");
        previousYears=years.join();
      }
      const year=yearPicker.value;
      const values=Array.from({length:12},(_,i)=>months[year+"-"+String(i+1).padStart(2,"0")]);
      const signature=JSON.stringify([year,values]);
      if(previous===signature) return;
      previous=signature;
      const known=values.filter(Number.isFinite);
      const max=Math.max(...known,0.000001),sum=known.reduce((a,b)=>a+b,0);
      chart.innerHTML=values.map((v,i)=>{
        const valid=Number.isFinite(v);
        const label=monthName.format(new Date(2000,i,1)).replace(/\.$/,"");
        return `<div class="month-bar"><span>${valid?number.format(v):"—"}</span>
          <i><b style="height:${valid?100*v/max:0}%"></b></i><span>${label}</span></div>`;
      }).join("");
      stats.innerHTML=`<span>${t("annualSum")} <b>${format(known.length?sum:null)}</b></span>
        <span>${t("monthlyMean")} <b>${format(known.length?sum/known.length:null)}</b></span>
        ${known.length<12?`<span>${t("missingMonths")}</span>`:""}`;
    };
    history.ontoggle=yearPicker.onchange=body.refresh;
  }
  addCover(line,row,room){
    line.classList.add("blind-row");
    const actions=document.createElement("div"),error=document.createElement("small");
    actions.className="cover-actions";
    error.setAttribute("role","alert");
    line.append(actions,error);
    const id=row.cover_control;
    // CoverEntityFeature flags from Home Assistant.
    const commands=[["open_cover",1,"arrow-up"],["stop_cover",8,"stop"],["close_cover",2,"arrow-down"]];
    let busy=false;
    actions.refresh=()=>{
      const state=this.h.states[id],attrs=state?.attributes;
      actions.hidden=!state||attrs.room_id!==room.id||attrs.source_entity!==row.source;
      if(actions.hidden) return;
      for(const [i,button] of [...actions.children].entries()){
        const [,flag]=commands[i];
        button.hidden=!(attrs.supported_features&flag);
        button.disabled=busy||["unknown","unavailable"].includes(state.state)||
          (flag===1&&(state.state==="opening"||attrs.current_position===100))||
          (flag===2&&(state.state==="closing"||state.state==="closed"));
      }
    };
    for(const [service,,icon] of commands){
      const button=document.createElement("button");
      button.title=this.t(service);
      button.setAttribute("aria-label",button.title+" · "+row.name);
      button.innerHTML=`<ha-icon icon="mdi:${icon}"></ha-icon>`;
      button.onclick=async()=>{
        actions.refresh();
        if(actions.hidden||button.hidden||button.disabled) return;
        busy=true;
        actions.refresh();
        error.textContent="";
        try{await this.h.callService("cover",service,{entity_id:id});}
        catch{error.textContent=this.t("controlError");}
        finally{busy=false;actions.refresh();}
      };
      actions.append(button);
    }
  }
  addPower(el,row,room,field){
    const t=k=>this.t(k), kind=row.kind;
    const id=row[field];
    if(!id) return;
    const bar=document.createElement("div");
    bar.className="power-control";
    bar.hidden=true;
    bar.innerHTML=`<button role="switch"><ha-icon></ha-icon><span></span></button><small>${esc(id)}</small><small role="alert"></small>`;
    el.append(bar);
    const button=bar.querySelector("button");
    const label=field==="wall_control"||kind==="wall"?t("switch")+" · "+row.name:row.name||t(kind);
    const error=bar.querySelector("[role=alert]");
    const source=field==="wall_control"?"switch":"source";
    bar.refresh=()=>{
      const state=this.h.states[id];
      bar.hidden=!state||!row[source]||row[source]!==row.original[source]||
        state.attributes.source_entity!==row[source]||state.attributes.room_id!==room.id;
      if(bar.hidden) return;
      const on=state.state==="on";
      button.disabled=button.busy||!["on","off"].includes(state.state);
      button.setAttribute("aria-checked",String(on));
      button.setAttribute("aria-label",label);
      button.querySelector("ha-icon").setAttribute("icon",on?"mdi:toggle-switch":"mdi:toggle-switch-off-outline");
      button.querySelector("span").textContent=field==="wall_control"?t("switch"):label;
      button.title=t(on?"turnOff":"turnOn");
    };
    button.onclick=async()=>{
      bar.refresh();
      if(bar.hidden||button.disabled) return;
      button.busy=button.disabled=true;
      error.textContent="";
      try{
        const action=this.h.states[id].state==="on"?"turn_off":"turn_on";
        await this.h.callService("switch",action,{entity_id:id});
      }catch{error.textContent=t("controlError");}
      finally{button.busy=false;bar.refresh();}
    };
  }
  detail(view,room) {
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
        if(row.kind==="door"&&(row.direction||"")!==(prev.direction||"")) change.direction=row.direction;
        if(row.kind==="window"){
          const w=row.window,old=prev.window||{};
          if(w.direction!==(old.direction||"")||w.blind!==(old.blind||"")||
             number(w.glazing)!==(old.glazing??null)||number(w.u_value)!==(old.u_value??null))
            change.window={...w,glazing:number(w.glazing),u_value:number(w.u_value)};
        }
        if(row.priority!==(prev.priority||"low")) change.priority=row.priority;
        if(isMeter(row)&&(row.include!==false)!==(prev.include!==false)) change.include=row.include!==false;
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
    view.className="room-editor";
    view.innerHTML=`<div class="groups"></div><footer hidden><span role="alert"></span>
      <button class="primary"><ha-icon icon="mdi:content-save-outline"></ha-icon>${t("save")}</button></footer>`;
    const footer=view.querySelector("footer");
    const dirty=()=>{
      const msg=payload();
      footer.hidden=!msg.changes.length&&!("floor_area" in msg)&&!view.querySelector("input:invalid");
      model.dirty=!footer.hidden;
      this.root.querySelector('[data-mode="configuration"]').classList.toggle("pending",model.dirty);
      footer.querySelector("span").textContent="";
    };
    const field=(label,content)=>`<label class="field"><span>${esc(label)}</span>${content}</label>`;
    const fixed=(label,value)=>field(label,`<input disabled value="${esc(value)}">`);
    const numeric=(key,value,label)=>field(label,`<input name="${key}" placeholder=" " type="number" step="any" min="0" value="${esc(value)}">`);
    const picker=(key,label)=>`<div class="picker" data-field="${key}">
      <input role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-label="${esc(label)}" placeholder="${t(label===t("tv")?"find_tv":"choose")}">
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
      el.dataset.kind=isMeter(row)?"meter":kind==="switch"?"outlet":kind;
      const directions=["","N","NE","E","SE","S","SW","W","NW"];
      const facing=field(t("direction"),`<select name="direction">${directions.map((d,i)=>option(d,t("directions")[i],kind==="door"?row.direction||"":w.direction)).join("")}</select>`);
      const meter=isMeter(row);
      el.innerHTML=`<div class="fields ${kind}">
        ${row.multiple?field(t("name"),`<input class="alias" placeholder=" " maxlength="80" name="name" value="${esc(row.name)}">`):fixed(t("name"),t(kind))}
        ${picker("source",t(meter?"meter":kind))}
        ${kind==="light"?picker("switch",t("switch")):""}
        ${meter?field(t("priority"),`<select name="priority">${["low","medium","high"].map(v=>option(v,t(v),row.priority)).join("")}</select>`):""}
        ${kind==="door"?facing:""}
        ${kind==="window"?numeric("glazing",w.glazing,t("size"))+numeric("u_value",w.u_value,t("uShort"))+
          facing+
          `<button class="blind-toggle" aria-label="${t("coverLine")}"></button>`:""}
        </div>
        ${kind==="window"?`<div class="fields cover">${fixed(t("coverLine"),t("blind"))}${picker("blind",t("blind"))}</div>`:""}
        <div class="reading"><output aria-label="${t(meter?"meter":kind)}"></output><small>${esc(row.entity)}</small></div>
        ${kind==="window"?`<div class="reading blind-reading" hidden><output aria-label="${t("coverLine")}"></output><small></small></div>`:""}`;
      block.append(el);
      if(meter){
        el.insertAdjacentHTML("beforeend",`<label class="usage-option"><input type="checkbox" ${row.include!==false?"checked":""}>${t("includeUsage")}</label>`);
        el.querySelector(".usage-option input").onchange=e=>{row.include=e.target.checked;dirty();};
      }
      const output=el.querySelector("output");
      output.model=row;
      if(kind==="light"){
        el.insertAdjacentHTML("beforeend",`<div class="reading wall-reading" hidden><output aria-label="${t("switch")}"></output><small></small></div>`);
        el.querySelector(".wall-reading output").wallRow=row;
      }
      for(const box of el.querySelectorAll(".picker")) wire(box,row,box.dataset.field);
      for(const input of el.querySelectorAll("[name]")){
        const target=kind==="window"&&["glazing","u_value","direction"].includes(input.name)?w:row;
        input.oninput=input.onchange=()=>{
          target[input.name]=input.value;
          dirty();
          if(input.name==="name") this.updateValues();
        };
      }
      if(kind==="window"){
        el.querySelector(".blind-reading output").windowRow=row;
        if(room.openings?.length){
          const legacy=document.createElement("select");
          legacy.setAttribute("aria-label",t("legacy"));
          legacy.innerHTML=option("",t("legacy"))+room.openings.map((o,i)=>
            option(i,[o.name||t("opening")+" "+(i+1),o.direction,o.glazing==null?"":o.glazing+" m²"].filter(Boolean).join(" · "))).join("");
          el.append(legacy);
          legacy.onchange=()=>{
            const opening=room.openings[legacy.value];
            if(!opening) return;
            for(const [key,value] of Object.entries({direction:opening.direction,glazing:opening.glazing,name:row.name||opening.name})){
              const control=el.querySelector('[name="'+key+'"]');
              control.value=value??"";
              control.oninput();
            }
          };
        }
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
    for(const [id,title,kinds] of roomGroups){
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
        block.innerHTML=`<h3>${t(kind==="switch"?"outlet":kind)}</h3>`;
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
      if(id==="structures"){
        const standalone=model.rows.filter(r=>r.kind==="blind"&&(r.original.name||r.original.source));
        if(standalone.length){
          const legacy=document.createElement("details");
          legacy.className="block";
          legacy.innerHTML="<summary>"+t("previousLinks")+"</summary>";
          section.append(legacy);
          for(const row of standalone){
            legacy.insertAdjacentHTML("beforeend","<h3>"+t(row.kind)+"</h3>");
            drawRow(legacy,row);
          }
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
        const media=p.kind==="tv";
        const brand=media?this.data.consoles?.[id]:"";
        if(excluded.has(id)||(!id.startsWith(p.domain+".")&&!brand)||
          (p.classes.length&&!p.classes.includes(state.attributes.device_class))) continue;
        const entity=h.entities?.[id];
        const device=h.devices?.[entity?.device_id];
        const area=entity?.area_id||device?.area_id;
        const name=state.attributes.friendly_name||id;
        const info=media?[brand,device?.name,device?.model,device?.manufacturer,entity?.platform].filter(Boolean).join(" "):"";
        let search=normalize(name+" "+id+" "+info);
        if(media){
          search=search.replace(/[_-]/g," ");
          search=search.replace(/\b(?:play\s*station|ps)\s*([345])?\b/g,(_,n="")=>"playstation ps"+n+" "+n);
          if(brand) search+=" console consola";
        }
        items.push({id,name,brand,local:area===room.area,search:search+" "+id});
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
        html+=`<div role="option" data-id="${esc(item.id)}">${esc(item.name)}<small>${item.brand?esc(item.brand)+" · ":""}${esc(item.id)}</small></div>`;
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
    for(const tile of this.root.querySelectorAll(".native-tile")) tile.hass=this.h;
    for(const bar of this.root.querySelectorAll(".power-control,.cover-actions,.usage,.metric")) bar.refresh();
    const slug=value=>value.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase()
      .replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");
    const ids=new Set(this.room.properties.map(p=>p.entity));
    for(const item of this.root.querySelectorAll(".entry output")) {
      if(item.wallRow){
        const source=item.wallRow.switch;
        item.parentElement.hidden=!source;
        if(source){
          item.nextElementSibling.textContent=this.t("switch")+" · "+source;
          this.updateConnection(item,source);
        }
        continue;
      }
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
      }:item.model;
      {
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
      this.updateConnection(item,p.source,!p.create&&p.original.source===p.source?p.entity:null);
    }
    for(const out of this.root.querySelectorAll(".summary-row output")){
      if(out.reading) this.updateReading(out,out.reading);
    }
  }
  updateConnection(out,source,helper){
    const missing=id=>{
      const state=this.h.states[id];
      return !state||["unknown","unavailable"].includes(state.state)||state.attributes?.source_status==="degraded";
    };
    const warning=missing(source)||!!helper&&missing(helper);
    out.classList.toggle("warning",warning);
    const text=this.t(warning?"offline":"receiving");
    if(out.textContent!==text) out.textContent=text;
  }
  updateReading(out,p){
    const s=this.h.states[p.original&&p.original.source!==p.source?p.source:p.entity];
    let text=!p.source?this.t("unassigned"):
      !s||s.state==="unavailable"?this.t("unavailable"):
      s.attributes?.source_status==="degraded"?this.t("degraded"):
      s.state==="unknown"?this.t("unknown"):
      p.kind==="occupancy"?this.t(s.state==="on"?"occupied":"clear"):
      p.kind==="light"?this.t(s.state==="on"?"lit":"unlit"):
      ["switch","wall"].includes(p.kind)?this.t(s.state==="on"?"switchOn":"switchOff"):
      this.h.formatEntityState(s);
    if(p.kind==="blind" && p.source && Number.isFinite(s?.attributes?.current_position)
        && !["unknown","unavailable"].includes(s.state)) text+=" · "+s.attributes.current_position+"%";
    {
      const source=this.h.states[p.source];
      const warning=!source||!s||[source.state,s.state].some(v=>["unknown","unavailable"].includes(v))||s.attributes?.source_status==="degraded";
      out.classList.toggle("warning",warning);
      if(warning) text=this.t("offline");
    }
    out.classList.toggle("active",["on","playing","open"].includes(s?.state)&&!out.classList.contains("warning"));
    if(out.textContent!==text) out.textContent=text;
  }
}
if(!customElements.get("bastet-homes-panel")) customElements.define("bastet-homes-panel",BastetHomes);
