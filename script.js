/* ---------------- datos del explorador ---------------- */
const VERBOS = [
  {v:"pensar",g:"c1",kr:"생각하다",f:["pienso","piensas","piensa","pensamos","pensáis","piensan"]},
  {v:"querer",g:"c1",kr:"원하다",f:["quiero","quieres","quiere","queremos","queréis","quieren"]},
  {v:"empezar",g:"c1",kr:"시작하다",f:["empiezo","empiezas","empieza","empezamos","empezáis","empiezan"]},
  {v:"comenzar",g:"c1",kr:"시작하다",f:["comienzo","comienzas","comienza","comenzamos","comenzáis","comienzan"]},
  {v:"entender",g:"c1",kr:"이해하다",f:["entiendo","entiendes","entiende","entendemos","entendéis","entienden"]},
  {v:"preferir",g:"c1",kr:"선호하다",f:["prefiero","prefieres","prefiere","preferimos","preferís","prefieren"]},
  {v:"cerrar",g:"c1",kr:"닫다",f:["cierro","cierras","cierra","cerramos","cerráis","cierran"]},
  {v:"perder",g:"c1",kr:"잃다",f:["pierdo","pierdes","pierde","perdemos","perdéis","pierden"]},
  {v:"sentir",g:"c1",kr:"느끼다",f:["siento","sientes","siente","sentimos","sentís","sienten"]},
  {v:"encender",g:"c1",kr:"켜다",f:["enciendo","enciendes","enciende","encendemos","encendéis","encienden"]},
  {v:"recomendar",g:"c1",kr:"추천하다",f:["recomiendo","recomiendas","recomienda","recomendamos","recomendáis","recomiendan"]},
  {v:"merendar",g:"c1",kr:"간식을 먹다",f:["meriendo","meriendas","merienda","merendamos","merendáis","meriendan"]},
  {v:"despertarse",g:"c1",kr:"잠에서 깨다",f:["me despierto","te despiertas","se despierta","nos despertamos","os despertáis","se despiertan"]},
  {v:"divertirse",g:"c1",kr:"즐기다",f:["me divierto","te diviertes","se divierte","nos divertimos","os divertís","se divierten"]},
  {v:"poder",g:"c2",kr:"할 수 있다",f:["puedo","puedes","puede","podemos","podéis","pueden"]},
  {v:"dormir",g:"c2",kr:"자다",f:["duermo","duermes","duerme","dormimos","dormís","duermen"]},
  {v:"volver",g:"c2",kr:"돌아오다",f:["vuelvo","vuelves","vuelve","volvemos","volvéis","vuelven"]},
  {v:"encontrar",g:"c2",kr:"찾다",f:["encuentro","encuentras","encuentra","encontramos","encontráis","encuentran"]},
  {v:"almorzar",g:"c2",kr:"점심을 먹다",f:["almuerzo","almuerzas","almuerza","almorzamos","almorzáis","almuerzan"]},
  {v:"jugar",g:"c2",kr:"놀다",f:["juego","juegas","juega","jugamos","jugáis","juegan"]},
  {v:"contar",g:"c2",kr:"세다 / 이야기하다",f:["cuento","cuentas","cuenta","contamos","contáis","cuentan"]},
  {v:"recordar",g:"c2",kr:"기억하다",f:["recuerdo","recuerdas","recuerda","recordamos","recordáis","recuerdan"]},
  {v:"mostrar",g:"c2",kr:"보여주다",f:["muestro","muestras","muestra","mostramos","mostráis","muestran"]},
  {v:"soñar",g:"c2",kr:"꿈꾸다",f:["sueño","sueñas","sueña","soñamos","soñáis","sueñan"]},
  {v:"morir",g:"c2",kr:"죽다",f:["muero","mueres","muere","morimos","morís","mueren"]},
  {v:"acostarse",g:"c2",kr:"잠자리에 들다",f:["me acuesto","te acuestas","se acuesta","nos acostamos","os acostáis","se acuestan"]},
  {v:"pedir",g:"c3",kr:"요청하다",f:["pido","pides","pide","pedimos","pedís","piden"]},
  {v:"servir",g:"c3",kr:"제공하다",f:["sirvo","sirves","sirve","servimos","servís","sirven"]},
  {v:"repetir",g:"c3",kr:"반복하다",f:["repito","repites","repite","repetimos","repetís","repiten"]},
  {v:"seguir",g:"c3",kr:"계속하다",f:["sigo","sigues","sigue","seguimos","seguís","siguen"]},
  {v:"conseguir",g:"c3",kr:"얻다",f:["consigo","consigues","consigue","conseguimos","conseguís","consiguen"]},
  {v:"medir",g:"c3",kr:"재다",f:["mido","mides","mide","medimos","medís","miden"]},
  {v:"competir",g:"c3",kr:"경쟁하다",f:["compito","compites","compite","competimos","competís","compiten"]},
  {v:"corregir",g:"c3",kr:"고치다",f:["corrijo","corriges","corrige","corregimos","corregís","corrigen"]},
  {v:"elegir",g:"c3",kr:"선택하다",f:["elijo","eliges","elige","elegimos","elegís","eligen"]},
  {v:"reír",g:"c3",kr:"웃다",f:["río","ríes","ríe","reímos","reís","ríen"]},
  {v:"sonreír",g:"c3",kr:"미소 짓다",f:["sonrío","sonríes","sonríe","sonreímos","sonreís","sonríen"]},
  {v:"vestirse",g:"c3",kr:"옷을 입다",f:["me visto","te vistes","se viste","nos vestimos","os vestís","se visten"]},
  {v:"despedirse",g:"c3",kr:"작별 인사를 하다",f:["me despido","te despides","se despide","nos despedimos","os despedís","se despiden"]},
  {v:"hacer",g:"c4",kr:"하다",f:["hago","haces","hace","hacemos","hacéis","hacen"]},
  {v:"poner",g:"c4",kr:"놓다",f:["pongo","pones","pone","ponemos","ponéis","ponen"]},
  {v:"salir",g:"c4",kr:"나가다",f:["salgo","sales","sale","salimos","salís","salen"]},
  {v:"traer",g:"c4",kr:"가져오다",f:["traigo","traes","trae","traemos","traéis","traen"]},
  {v:"caer",g:"c4",kr:"떨어지다",f:["caigo","caes","cae","caemos","caéis","caen"]},
  {v:"valer",g:"c4",kr:"가치가 있다",f:["valgo","vales","vale","valemos","valéis","valen"]},
  {v:"deshacer",g:"c4",kr:"풀다",f:["deshago","deshaces","deshace","deshacemos","deshacéis","deshacen"]},
  {v:"componer",g:"c4",kr:"작곡하다",f:["compongo","compones","compone","componemos","componéis","componen"]},
  {v:"atraer",g:"c4",kr:"끌어당기다",f:["atraigo","atraes","atrae","atraemos","atraéis","atraen"]},
  {v:"conocer",g:"c4",kr:"알다 (사람·장소)",f:["conozco","conoces","conoce","conocemos","conocéis","conocen"]},
  {v:"parecer",g:"c4",kr:"~처럼 보이다",f:["parezco","pareces","parece","parecemos","parecéis","parecen"]},
  {v:"ofrecer",g:"c4",kr:"제공하다",f:["ofrezco","ofreces","ofrece","ofrecemos","ofrecéis","ofrecen"]},
  {v:"conducir",g:"c4",kr:"운전하다",f:["conduzco","conduces","conduce","conducimos","conducís","conducen"]},
  {v:"traducir",g:"c4",kr:"번역하다",f:["traduzco","traduces","traduce","traducimos","traducís","traducen"]},
  {v:"dar",g:"c4",kr:"주다",f:["doy","das","da","damos","dais","dan"]},
  {v:"estar",g:"c4",kr:"있다 (상태)",f:["estoy","estás","está","estamos","estáis","están"]},
  {v:"ver",g:"c4",kr:"보다",f:["veo","ves","ve","vemos","veis","ven"]},
  {v:"saber",g:"c4",kr:"알다 (정보)",f:["sé","sabes","sabe","sabemos","sabéis","saben"]},
  {v:"caber",g:"c4",kr:"들어가다 (공간)",f:["quepo","cabes","cabe","cabemos","cabéis","caben"]},
  {v:"tener",g:"c5",kr:"가지다",f:["tengo","tienes","tiene","tenemos","tenéis","tienen"]},
  {v:"venir",g:"c5",kr:"오다",f:["vengo","vienes","viene","venimos","venís","vienen"]},
  {v:"decir",g:"c5",kr:"말하다",f:["digo","dices","dice","decimos","decís","dicen"]},
  {v:"oír",g:"c5",kr:"듣다",f:["oigo","oyes","oye","oímos","oís","oyen"]},
  {v:"mantener",g:"c5",kr:"유지하다",f:["mantengo","mantienes","mantiene","mantenemos","mantenéis","mantienen"]},
  {v:"obtener",g:"c5",kr:"얻다",f:["obtengo","obtienes","obtiene","obtenemos","obtenéis","obtienen"]},
  {v:"contener",g:"c5",kr:"담고 있다",f:["contengo","contienes","contiene","contenemos","contenéis","contienen"]},
  {v:"convenir",g:"c5",kr:"적합하다",f:["convengo","convienes","conviene","convenimos","convenís","convienen"]},
  {v:"prevenir",g:"c5",kr:"예방하다",f:["prevengo","previenes","previene","prevenimos","prevenís","previenen"]},
  {v:"predecir",g:"c5",kr:"예언하다",f:["predigo","predices","predice","predecimos","predecís","predicen"]},
  {v:"ser",g:"c6",kr:"이다",f:["soy","eres","es","somos","sois","son"]},
  {v:"ir",g:"c6",kr:"가다",f:["voy","vas","va","vamos","vais","van"]},
  {v:"construir",g:"c7",kr:"짓다",f:["construyo","construyes","construye","construimos","construís","construyen"]},
  {v:"incluir",g:"c7",kr:"포함하다",f:["incluyo","incluyes","incluye","incluimos","incluís","incluyen"]},
  {v:"destruir",g:"c7",kr:"파괴하다",f:["destruyo","destruyes","destruye","destruimos","destruís","destruyen"]},
  {v:"concluir",g:"c7",kr:"결론짓다",f:["concluyo","concluyes","concluye","concluimos","concluís","concluyen"]},
  {v:"huir",g:"c7",kr:"도망치다",f:["huyo","huyes","huye","huimos","huis","huyen"]},
  {v:"escoger",g:"c7",kr:"고르다",f:["escojo","escoges","escoge","escogemos","escogéis","escogen"]},
  {v:"recoger",g:"c7",kr:"줍다",f:["recojo","recoges","recoge","recogemos","recogéis","recogen"]},
  {v:"proteger",g:"c7",kr:"보호하다",f:["protejo","proteges","protege","protegemos","protegéis","protegen"]},
  {v:"dirigir",g:"c7",kr:"지휘하다",f:["dirijo","diriges","dirige","dirigimos","dirigís","dirigen"]},
  {v:"exigir",g:"c7",kr:"요구하다",f:["exijo","exiges","exige","exigimos","exigís","exigen"]},
  {v:"distinguir",g:"c7",kr:"구별하다",f:["distingo","distingues","distingue","distinguimos","distinguís","distinguen"]},
  {v:"enviar",g:"c7",kr:"보내다",f:["envío","envías","envía","enviamos","enviáis","envían"]},
  {v:"confiar",g:"c7",kr:"신뢰하다",f:["confío","confías","confía","confiamos","confiáis","confían"]},
  {v:"continuar",g:"c7",kr:"계속하다",f:["continúo","continúas","continúa","continuamos","continuáis","continúan"]},
  {v:"actuar",g:"c7",kr:"행동하다",f:["actúo","actúas","actúa","actuamos","actuáis","actúan"]},
  {v:"nevar",g:"c1",kr:"눈이 오다",imp:[["impersonal","nieva"]],nota:"Solo se usa en tercera persona del singular."},
  {v:"llover",g:"c2",kr:"비가 오다",imp:[["impersonal","llueve"]],nota:"Solo se usa en tercera persona del singular."},
  {v:"costar",g:"c2",kr:"(값이) 들다",imp:[["singular","cuesta"],["plural","cuestan"]],nota:"¿Cuánto cuesta el pasaje? · ¿Cuánto cuestan los tiquetes?"},
  {v:"doler",g:"c2",kr:"아프다",imp:[["singular","duele"],["plural","duelen"]],nota:"Funciona como gustar: me duele la cabeza · me duelen los pies."},
  {v:"haber",g:"c6",kr:"있다 (존재)",imp:[["impersonal","hay"],["yo","he"],["tú","has"],["él / ella / usted","ha"],["nosotros / nosotras","hemos"],["vosotros / vosotras","habéis"],["ustedes / ellos / ellas","han"]],nota:"hay no cambia nunca; las demás formas son auxiliares: he comido."}
];
const PRON = ["yo","tú","él / ella / usted","nosotros / nosotras","vosotros / vosotras","ustedes / ellos / ellas"];
const GRUPOS_RAIZ = ["c1","c2","c3","c5"];
const FILTROS = [
  ["todos","Todos",""],
  ["c1","e → ie","c1"],
  ["c2","o → ue","c2"],
  ["c3","e → i","c3"],
  ["c4","yo irregular","c4"],
  ["c5","doble","c5"],
  ["c6","totales","c6"],
  ["c7","ortográficos","c7"]
];

const picker = document.getElementById("picker");
const conjbox = document.getElementById("conjbox");
const filtros = document.getElementById("filtros");
const conteo = document.getElementById("conteo");
let filtroActivo = "todos";
let seleccion = 0;

function pintarVerbo(i){
  const d = VERBOS[i];
  seleccion = i;
  let filas;
  if(d.imp){
    filas = d.imp.map(([et,form])=>`<tr><th>${et}</th><td>${form}</td></tr>`).join("");
  } else {
    const marcar = GRUPOS_RAIZ.includes(d.g);
    filas = d.f.map((form,k)=>
      `<tr${marcar && (k===3||k===4) ? ' class="reg"' : ''}><th>${PRON[k]}</th><td>${form}</td></tr>`).join("");
  }
  const nota = d.nota ? `<div class="note-box" style="--accent:var(--${d.g})"><span class="tag">Uso</span>${d.nota}</div>` : "";
  conjbox.innerHTML =
    `<table class="conj" style="--accent:var(--${d.g})">
       <caption>${d.v} <span class="gl kr">${d.kr}</span></caption>${filas}
     </table>${nota}`;
  [...picker.children].forEach(b=>b.setAttribute("aria-pressed", Number(b.dataset.i)===i));
}

function pintarPicker(){
  picker.innerHTML = "";
  const visibles = VERBOS.map((d,i)=>[d,i]).filter(([d])=> filtroActivo==="todos" || d.g===filtroActivo);
  visibles.forEach(([d,i])=>{
    const b = document.createElement("button");
    b.type="button"; b.textContent=d.v; b.dataset.i=i;
    b.style.setProperty("--pc",`var(--${d.g})`);
    b.setAttribute("aria-pressed", String(i===seleccion));
    b.addEventListener("click",()=>pintarVerbo(i));
    picker.appendChild(b);
  });
  conteo.textContent = visibles.length + " verbos";
}

FILTROS.forEach(([id,texto,gcol])=>{
  const b = document.createElement("button");
  b.type="button"; b.textContent=texto; b.className="filtro";
  if(gcol) b.style.setProperty("--pc",`var(--${gcol})`);
  b.setAttribute("aria-pressed", String(id==="todos"));
  b.addEventListener("click",()=>{
    filtroActivo = id;
    [...filtros.children].forEach(x=>x.setAttribute("aria-pressed", x===b));
    pintarPicker();
  });
  filtros.appendChild(b);
});
pintarPicker();
pintarVerbo(0);

/* ---------------- repaso final ---------------- */
const QUIZ = [
  {s:"Yo no ___ la respuesta.", o:["sabo","sé","sabio"], ok:1},
  {s:"Nosotros ___ a las siete de la mañana.", o:["empiezamos","empezamos","empiezo"], ok:1},
  {s:"¿Ustedes ___ tiempo esta tarde?", o:["tienen","tenen","tienes"], ok:0},
  {s:"Ella ___ un jugo de mango.", o:["pede","pide","piede"], ok:1},
  {s:"Vosotros ___ muy rápido.", o:["comeis","coméis","comáis"], ok:1},
  {s:"El bus ___ a las cinco.", o:["salgo","sale","sala"], ok:1},
  {s:"Tú ___ muy temprano.", o:["duermes","dormes","duermas"], ok:0},
  {s:"Yo ___ la mesa antes de comer.", o:["poño","pongo","ponjo"], ok:1},
  {s:"Vosotras ___ de Medellín, ¿verdad?", o:["sois","son","sóis"], ok:0},
  {s:"Yo ___ a Camila desde hace un año.", o:["sé","conozco","conoco"], ok:1},
  {s:"¿Cuánto ___ el almuerzo aquí?", o:["costa","cuesta","cuestan"], ok:1},
  {s:"Vosotros ___ al parque los sábados.", o:["vais","váis","vayáis"], ok:0}
];
function pintarQuiz(el, desde, hasta){
  el.innerHTML = QUIZ.slice(desde,hasta).map(q=>
    `<div class="q"><div class="stem">${q.s}</div><div class="opts">${
      q.o.map((t,i)=>`<span class="opt${i===q.ok?' ok':''}">${t}</span>`).join("")
    }</div></div>`).join("");
}
pintarQuiz(document.getElementById("quizA"),0,6);
pintarQuiz(document.getElementById("quizB"),6,12);

/* ---------------- navegación ---------------- */
const slides = [...document.querySelectorAll(".slide")];
const bar = document.querySelector("#progress i");
const count = document.getElementById("count");
const label = document.getElementById("label");
let cur = 0;

function ir(n){
  cur = Math.max(0, Math.min(slides.length-1, n));
  slides.forEach((s,i)=>s.classList.toggle("active", i===cur));
  const s = slides[cur];
  const color = `var(--${s.dataset.color||"c4"})`;
  document.documentElement.style.setProperty("--accent", color);
  s.style.setProperty("--accent", color);
  bar.style.width = ((cur+1)/slides.length*100)+"%";
  count.textContent = String(cur+1).padStart(2,"0")+" / "+slides.length;
  label.textContent = s.dataset.label||"";
  s.scrollTop = 0;
}
document.getElementById("next").onclick = ()=>ir(cur+1);
document.getElementById("prev").onclick = ()=>ir(cur-1);
document.addEventListener("keydown", e=>{
  if(e.key==="ArrowRight"||e.key==="PageDown"||e.key===" "){e.preventDefault();ir(cur+1);}
  else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();ir(cur-1);}
  else if(e.key==="Home"){ir(0);}
  else if(e.key==="End"){ir(slides.length-1);}
  else if(e.key==="r"||e.key==="R"){slides[cur].classList.toggle("revealed");}
});
document.querySelectorAll("[data-reveal]").forEach(b=>{
  b.addEventListener("click", ()=>{
    const s = b.closest(".slide");
    s.classList.toggle("revealed");
    b.textContent = s.classList.contains("revealed") ? "Ocultar respuestas" : "Mostrar respuestas";
  });
});
ir(0);
