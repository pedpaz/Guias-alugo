/* ===== FR BUENO · tópico "O condomínio" (22/12/2026) =====
   Fonte única: edite _padrao/fr-bueno/condominio.js e rode
   python3 _padrao/fr-bueno/aplicar.py (reescreve os 7 guias do prédio).
   Base: Regimento Interno R4 (12/05/2026), cartazes e guia do hóspede da Prime Service. */
var HIDRO_VALOR = "R$ 100";
(function(){
  function item(nome, onde, hora){ return '<div class="cd-i"><b>'+nome+'</b><span>'+onde+'</span><em>'+hora+'</em></div>'; }
  function lista(a){ return '<div class="cd-l">'+a.map(function(x){ return item(x[0],x[1],x[2]); }).join('')+'</div>'; }

  var T = {
  pt:{
    tp:{t:'O condomínio', s:'O que pode usar, hidromassagem e regras'},
    areas:{ titulo:'O que você pode usar', sub:'Depende de quantas noites você fica',
      lead:'O condomínio libera as áreas de lazer conforme o tamanho da estadia. Veja o que vale para a sua.',
      blocos:[
       {pill:'Desde a 1ª noite', dest:true, h:'Liberado para todos os hóspedes', p:[lista([
         ['Piscina de borda infinita','24º andar','8h às 22h'],
         ['Piscina coberta com raia','23º andar','8h às 22h'],
         ['Academia','23º andar','5h à meia-noite'],
         ['Sauna úmida','23º andar','5h à meia-noite'],
         ['Coworking e sala de reunião','até 14 pessoas','uso livre'],
         ['Lounge de jogos','peças na portaria','8h às 22h'],
         ['Brinquedoteca','até 6 anos, com adulto','8h às 22h'],
         ['Garden','14º andar','uso livre']]),
         'Se a academia estiver fechada, peça a chave na portaria e devolva depois do treino.']},
       {pill:'Com reserva e taxa', h:'Hidromassagem (espaço relax)', p:['Fica no 23º andar. A reserva é feita <b>só pela aluGO</b> e tem custo adicional. Veja a parte <b>Hidromassagem</b>, logo abaixo.']},
       {pill:'A partir de 7 noites', h:'Churrasqueira e espaço gourmet', p:['Ficam no 24º andar, com reserva antecipada e taxa do condomínio. Peça para a gente com pelo menos <b>7 dias de antecedência</b>. O espaço gourmet recebe até 30 pessoas, mas só entram hóspedes cadastrados.','A copa bar está <b>indisponível</b> no momento.']},
       {pill:'Acima de 30 dias', h:'Salão de festas', p:['Não é liberado para estadias curtas.']}
      ]},
    hidro:{ titulo:'Hidromassagem', sub:'Reserva pela aluGO, com custo adicional',
      lead:'A hidromassagem do prédio é usada com hora marcada. Ela não está incluída na diária.',
      btn:'Pedir reserva da hidromassagem',
      zap:'Olá! Sou hóspede do FR Bueno e quero reservar a hidromassagem. Apartamento: ___ · Dia: ___ · Horário: ___',
      blocos:[
       {dest:true, h:'Quanto custa', chave:HIDRO_VALOR, p:['Por período de <b>2 horas</b>, para o apartamento. A reserva só vale depois do pagamento confirmado.']},
       {h:'Como reservar', ul:['Peça para a gente até a <b>véspera</b>, com o dia e o horário','A gente confere se está livre e combina o pagamento','Com o pagamento confirmado, fazemos a reserva no condomínio e avisamos você']},
       {h:'Horários', p:['9h às 11h · 12h às 14h · 14h às 16h · 16h às 18h · 18h às 20h · 20h às 22h','Na <b>segunda à tarde</b> fica fechada para limpeza.']},
       {h:'Cancelar', p:['Avise com pelo menos <b>4 horas</b> de antecedência. Depois disso o valor não é devolvido.']},
       {h:'Para usar', ul:['Só hóspedes cadastrados, <b>1 período por dia</b>','Ducha antes de entrar e roupa de banho','Sem comida, bebida, vidro, caixa de som, óleo ou espuma','Menores de 12 anos só com um adulto responsável','Prenda o cabelo comprido e fique longe da sucção','Banho muito longo ou muito quente não é recomendado']}
      ]},
    convivio:{ titulo:'Regras do prédio', sub:'Lixo, piscina, elevador, entregas e pets',
      lead:'São regras do condomínio, conferidas pela portaria. Multa aplicada pelo prédio é repassada a quem causou.',
      blocos:[
       {dest:true, h:'Lixo', p:['Leve o lixo ensacado até as lixeiras grandes, <b>atrás dos elevadores</b>, no Pavimento 1 ou no Subsolo 1. Use o elevador de carga.','A lixeirinha <b>ao lado</b> dos elevadores é só para papel pequeno.']},
       {h:'Piscinas', ul:['Passe na ducha antes de entrar','Sem comida ou bebida na borda e dentro da água; só nas mesas','Proibido vidro, caixa de som e fumar','Menores de 12 anos só com um adulto responsável','Animais não entram']},
       {h:'Academia e sauna', ul:['Academia: tênis e roupa de treino, sem comida, som só com fone; dos 12 aos 15 anos, com um responsável; menores de 12 não entram','Sauna: até 2 horas por período; menores de 16 anos só com um responsável. Ligue ao chegar e desligue ao sair']},
       {h:'Elevadores e corredores', ul:['Não circule em roupa de banho, molhado ou sem camisa','Crianças menores de 10 anos só acompanhadas','Deixe o corredor livre: nada de calçados, malas ou lixo na porta']},
       {h:'Portaria e entregas', ul:['Entregador não sobe: retire na portaria','A portaria recebe só encomendas pequenas','Não guarda malas nem chaves','Portaria 24h: (62) 98572-0090']},
       {h:'Varanda e apartamento', ul:['Não pendure roupa ou toalha na varanda nem na janela','Não jogue nada pela janela','Proibido fumar, vape, narguilé, incenso, botijão de gás e fogareiro']},
       {h:'Garagem', ul:['Até 10 km/h, com o farol aceso','Use só a vaga do apartamento, de preferência de ré','Proibido carregar carro elétrico nas tomadas']},
       {h:'Animais', p:['Só com autorização prévia da aluGO. No prédio: guia sempre, focinheira nos de grande porte, elevador de carga e nada de áreas de lazer. Recolha a sujeira.']},
       {h:'Se o alarme de incêndio tocar', p:['Desça pelas <b>escadas</b>, nunca pelo elevador, e siga a orientação da portaria. Bombeiros: <b>193</b>. SAMU: <b>192</b>.','Os botões de incêndio são sensíveis: não encoste sem necessidade.'],},
       {h:'Guia oficial do condomínio', p:['<a href="https://drive.google.com/file/d/1nBFxfKgrxTDFzuVtP3uvrGq6HVmOw9kj/view" target="_blank" rel="noopener">Abrir o guia do hóspede da Prime Service</a>']}
      ]},
    lazer:{ lead:'Fotos e dias de limpeza. Os horários e o que cada estadia pode usar estão em <a href="#areas" onclick="abrir(\'areas\');return false">O condomínio</a>.',
      liberado:null, relaxH:'Academia e espaço relax',
      relaxP:['A academia tem 178 m² e fica voltada para a cidade. A hidromassagem fica no espaço relax, com reserva pela aluGO e <b>custo adicional</b>: veja <a href="#hidro" onclick="abrir(\'hidro\');return false">Hidromassagem</a>.'],
      squashH:'Squash e brinquedoteca', squashP:['O uso da quadra de squash depende de reserva no condomínio: fale com a gente antes. A brinquedoteca é livre para crianças de até 6 anos, com um adulto.']},
    lixo:['Leve o lixo ensacado até as lixeiras grandes, atrás dos elevadores, no Pavimento 1 ou no Subsolo 1. A lixeirinha ao lado dos elevadores é só para papel pequeno.']
  },
  en:{
    tp:{t:'The building', s:'What you can use, hot tub and rules'},
    areas:{ titulo:'What you can use', sub:'It depends on how many nights you stay',
      lead:'The building opens its leisure areas according to the length of your stay. Here is what applies to yours.',
      blocos:[
       {pill:'From the 1st night', dest:true, h:'Open to all guests', p:[lista([
         ['Infinity pool','24th floor','8 am to 10 pm'],
         ['Indoor lap pool','23rd floor','8 am to 10 pm'],
         ['Gym','23rd floor','5 am to midnight'],
         ['Steam room','23rd floor','5 am to midnight'],
         ['Coworking and meeting room','up to 14 people','free use'],
         ['Games lounge','equipment at the front desk','8 am to 10 pm'],
         ['Kids’ room','up to age 6, with an adult','8 am to 10 pm'],
         ['Garden','14th floor','free use']]),
         'If the gym is closed, ask for the key at the front desk and return it afterwards.']},
       {pill:'Booking and fee', h:'Hot tub (relax space)', p:['On the 23rd floor. Booked <b>only through aluGO</b>, at an extra cost. See <b>Hot tub</b> below.']},
       {pill:'From 7 nights', h:'Barbecue and gourmet space', p:['On the 24th floor, with advance booking and a building fee. Ask us at least <b>7 days ahead</b>. The gourmet space holds up to 30 people, but only registered guests may enter.','The bar pantry is <b>currently unavailable</b>.']},
       {pill:'Over 30 days', h:'Party room', p:['Not available for short stays.']}
      ]},
    hidro:{ titulo:'Hot tub', sub:'Booked through aluGO, at an extra cost',
      lead:'The building’s hot tub is used by appointment. It is not included in the nightly rate.',
      btn:'Request a hot tub booking',
      zap:'Hello! I am a guest at FR Bueno and would like to book the hot tub. Apartment: ___ · Day: ___ · Time: ___',
      blocos:[
       {dest:true, h:'Price', chave:HIDRO_VALOR, p:['Per <b>2-hour</b> slot, for the apartment. The booking is only valid once payment is confirmed.']},
       {h:'How to book', ul:['Ask us by the <b>day before</b>, with the day and time','We check availability and arrange payment','Once payment is confirmed, we book it with the building and let you know']},
       {h:'Time slots', p:['9–11 am · 12–2 pm · 2–4 pm · 4–6 pm · 6–8 pm · 8–10 pm','Closed for cleaning on <b>Monday afternoons</b>.']},
       {h:'Cancelling', p:['Let us know at least <b>4 hours</b> ahead. After that the amount is not refunded.']},
       {h:'House rules', ul:['Registered guests only, <b>1 slot per day</b>','Shower first and wear swimwear','No food, drinks, glass, speakers, oils or foam','Children under 12 only with a responsible adult','Tie up long hair and stay away from the suction inlets','Very long or very hot baths are not recommended']}
      ]},
    convivio:{ titulo:'Building rules', sub:'Rubbish, pool, elevator, deliveries and pets',
      lead:'These are the building’s rules, checked by the front desk. Any fine issued by the building is passed on to whoever caused it.',
      blocos:[
       {dest:true, h:'Rubbish', p:['Take bagged rubbish to the large bins <b>behind the elevators</b>, on Floor 1 or Basement 1. Use the service elevator.','The small bin <b>beside</b> the elevators is for small paper only.']},
       {h:'Pools', ul:['Shower before entering','No food or drinks at the edge or in the water; tables only','No glass, speakers or smoking','Children under 12 only with a responsible adult','No pets']},
       {h:'Gym and steam room', ul:['Gym: trainers and sportswear, no food, headphones only; ages 12 to 15 with a responsible adult; under 12 not allowed','Steam room: up to 2 hours per period; under 16 only with a responsible adult. Turn it on when you arrive and off when you leave']},
       {h:'Elevators and hallways', ul:['Do not walk around in swimwear, wet or shirtless','Children under 10 must be accompanied','Keep the hallway clear: no shoes, luggage or rubbish at the door']},
       {h:'Front desk and deliveries', ul:['Couriers do not go up: collect at the front desk','Only small parcels are accepted','Luggage and keys are not stored','24h front desk: +55 62 98572-0090']},
       {h:'Balcony and apartment', ul:['Do not hang clothes or towels on the balcony or windows','Do not throw anything out of the window','No smoking, vaping, hookah, incense, gas cylinders or camping stoves']},
       {h:'Garage', ul:['Up to 10 km/h, headlights on','Use only the apartment’s space, preferably reversing in','Charging electric cars from the outlets is forbidden']},
       {h:'Pets', p:['Only with prior authorisation from aluGO. In the building: always on a leash, muzzle for large dogs, service elevator, and no leisure areas. Clean up after your pet.']},
       {h:'If the fire alarm sounds', p:['Go down by the <b>stairs</b>, never the elevator, and follow the front desk’s instructions. Fire department: <b>193</b>. Ambulance: <b>192</b>.','The fire buttons are sensitive: do not touch them unnecessarily.']},
       {h:'Official building guide', p:['<a href="https://drive.google.com/file/d/1nBFxfKgrxTDFzuVtP3uvrGq6HVmOw9kj/view" target="_blank" rel="noopener">Open the Prime Service guest guide</a>']}
      ]},
    lazer:{ lead:'Photos and cleaning days. Opening hours and what each stay can use are in <a href="#areas" onclick="abrir(\'areas\');return false">The building</a>.',
      relaxH:'Gym and relax space', relaxP:['The gym has 178 m² and faces the city. The hot tub is in the relax space, booked through aluGO at an <b>extra cost</b>: see <a href="#hidro" onclick="abrir(\'hidro\');return false">Hot tub</a>.'],
      squashH:'Squash and kids’ room', squashP:['The squash court needs a booking with the building: talk to us first. The kids’ room is free for children up to 6, with an adult.']},
    lixo:['Take bagged rubbish to the large bins behind the elevators, on Floor 1 or Basement 1. The small bin beside the elevators is for small paper only.']
  },
  es:{
    tp:{t:'El condominio', s:'Qué puedes usar, hidromasaje y reglas'},
    areas:{ titulo:'Qué puedes usar', sub:'Depende de cuántas noches te quedas',
      lead:'El condominio habilita las áreas de ocio según la duración de la estadía. Mira lo que vale para la tuya.',
      blocos:[
       {pill:'Desde la 1ª noche', dest:true, h:'Habilitado para todos los huéspedes', p:[lista([
         ['Piscina de borde infinito','piso 24','8 a 22 h'],
         ['Piscina cubierta con carril','piso 23','8 a 22 h'],
         ['Gimnasio','piso 23','5 h a medianoche'],
         ['Sauna húmeda','piso 23','5 h a medianoche'],
         ['Coworking y sala de reuniones','hasta 14 personas','uso libre'],
         ['Sala de juegos','accesorios en portería','8 a 22 h'],
         ['Ludoteca','hasta 6 años, con un adulto','8 a 22 h'],
         ['Garden','piso 14','uso libre']]),
         'Si el gimnasio está cerrado, pide la llave en portería y devuélvela después.']},
       {pill:'Con reserva y tarifa', h:'Hidromasaje (espacio relax)', p:['Está en el piso 23. Se reserva <b>solo por aluGO</b> y tiene costo adicional. Mira la parte <b>Hidromasaje</b>, más abajo.']},
       {pill:'A partir de 7 noches', h:'Parrilla y espacio gourmet', p:['Están en el piso 24, con reserva anticipada y tarifa del condominio. Pídelo con al menos <b>7 días de anticipación</b>. El espacio gourmet recibe hasta 30 personas, pero solo entran huéspedes registrados.','La copa bar <b>no está disponible</b> por el momento.']},
       {pill:'Más de 30 días', h:'Salón de fiestas', p:['No está disponible para estadías cortas.']}
      ]},
    hidro:{ titulo:'Hidromasaje', sub:'Reserva por aluGO, con costo adicional',
      lead:'El hidromasaje del edificio se usa con hora marcada. No está incluido en la tarifa.',
      btn:'Pedir reserva del hidromasaje',
      zap:'¡Hola! Soy huésped del FR Bueno y quiero reservar el hidromasaje. Apartamento: ___ · Día: ___ · Horario: ___',
      blocos:[
       {dest:true, h:'Cuánto cuesta', chave:HIDRO_VALOR, p:['Por turno de <b>2 horas</b>, para el apartamento. La reserva solo vale después del pago confirmado.']},
       {h:'Cómo reservar', ul:['Pídelo hasta el <b>día anterior</b>, con el día y el horario','Verificamos si está libre y acordamos el pago','Con el pago confirmado, reservamos en el condominio y te avisamos']},
       {h:'Horarios', p:['9 a 11 · 12 a 14 · 14 a 16 · 16 a 18 · 18 a 20 · 20 a 22 h','Los <b>lunes por la tarde</b> está cerrado por limpieza.']},
       {h:'Cancelar', p:['Avisa con al menos <b>4 horas</b> de anticipación. Después el valor no se devuelve.']},
       {h:'Para usarlo', ul:['Solo huéspedes registrados, <b>1 turno por día</b>','Ducha antes de entrar y traje de baño','Sin comida, bebida, vidrio, parlantes, aceites ni espuma','Menores de 12 años solo con un adulto responsable','Recoge el pelo largo y aléjate de la succión','No se recomiendan baños muy largos o muy calientes']}
      ]},
    convivio:{ titulo:'Reglas del edificio', sub:'Basura, piscina, ascensor, entregas y mascotas',
      lead:'Son reglas del condominio, controladas por la portería. Toda multa del edificio se traslada a quien la causó.',
      blocos:[
       {dest:true, h:'Basura', p:['Lleva la basura en bolsa cerrada a los contenedores grandes, <b>detrás de los ascensores</b>, en el Pavimento 1 o en el Subsuelo 1. Usa el ascensor de carga.','El cestito <b>al lado</b> de los ascensores es solo para papeles pequeños.']},
       {h:'Piscinas', ul:['Dúchate antes de entrar','Sin comida ni bebida en el borde o en el agua; solo en las mesas','Prohibido vidrio, parlantes y fumar','Menores de 12 años solo con un adulto responsable','No entran mascotas']},
       {h:'Gimnasio y sauna', ul:['Gimnasio: zapatillas y ropa deportiva, sin comida, música solo con auriculares; de 12 a 15 años, con un responsable; menores de 12 no entran','Sauna: hasta 2 horas por período; menores de 16 solo con un responsable. Enciéndela al llegar y apágala al salir']},
       {h:'Ascensores y pasillos', ul:['No circules en traje de baño, mojado o sin camiseta','Menores de 10 años siempre acompañados','Deja libre el pasillo: nada de calzado, valijas ni basura en la puerta']},
       {h:'Portería y entregas', ul:['El repartidor no sube: retira en portería','Solo reciben encomiendas pequeñas','No guardan valijas ni llaves','Portería 24 h: +55 62 98572-0090']},
       {h:'Balcón y apartamento', ul:['No cuelgues ropa ni toallas en el balcón o la ventana','No arrojes nada por la ventana','Prohibido fumar, vapear, narguile, incienso, garrafas de gas y hornillos']},
       {h:'Cochera', ul:['Hasta 10 km/h, con las luces encendidas','Usa solo la plaza del apartamento, de preferencia en reversa','Prohibido cargar autos eléctricos en los enchufes']},
       {h:'Mascotas', p:['Solo con autorización previa de aluGO. En el edificio: siempre con correa, bozal en perros grandes, ascensor de carga y nada de áreas de ocio. Recoge la suciedad.']},
       {h:'Si suena la alarma de incendio', p:['Baja por las <b>escaleras</b>, nunca por el ascensor, y sigue a la portería. Bomberos: <b>193</b>. SAMU: <b>192</b>.','Los botones de incendio son sensibles: no los toques sin necesidad.']},
       {h:'Guía oficial del condominio', p:['<a href="https://drive.google.com/file/d/1nBFxfKgrxTDFzuVtP3uvrGq6HVmOw9kj/view" target="_blank" rel="noopener">Abrir la guía del huésped de Prime Service</a>']}
      ]},
    lazer:{ lead:'Fotos y días de limpieza. Los horarios y lo que cada estadía puede usar están en <a href="#areas" onclick="abrir(\'areas\');return false">El condominio</a>.',
      relaxH:'Gimnasio y espacio relax', relaxP:['El gimnasio tiene 178 m² y mira a la ciudad. El hidromasaje está en el espacio relax, con reserva por aluGO y <b>costo adicional</b>: mira <a href="#hidro" onclick="abrir(\'hidro\');return false">Hidromasaje</a>.'],
      squashH:'Squash y ludoteca', squashP:['La cancha de squash depende de reserva en el condominio: háblanos antes. La ludoteca es libre para niños de hasta 6 años, con un adulto.']},
    lixo:['Lleva la basura en bolsa cerrada a los contenedores grandes, detrás de los ascensores, en el Pavimento 1 o en el Subsuelo 1. El cestito al lado de los ascensores es solo para papeles pequeños.']
  }};

  TELAS.push({id:'areas', n:'14', corpo:blocos});
  TELAS.push({id:'hidro', n:'15', corpo:function(d){ return blocos(d)+
    '<a class="btn laranja" href="#" onclick="zap(TXT[L].tela_hidro.zap);return false">'+d.btn+'</a>'; }});
  TELAS.push({id:'convivio', n:'16', corpo:blocos});

  var SIN = {
    pt:{areas:['horario','horarios','que horas','abre','fecha','piscina','academia','sauna','coworking','jogos','brinquedoteca','garden','churrasqueira','gourmet','salao de festas','copa bar','area comum','7 diarias'],
        hidro:['hidro','hidromassagem','jacuzzi','banheira','spa','ofuro','relax','espaco relax','taxa','reservar'],
        convivio:['lixo','lixeira','elevador','entrega','mala','malas','guardar mala','encomenda','pet','cachorro','incendio','alarme','multa','condominio','regimento','portaria','telefone da portaria','roupa de banho','varanda','entulho']},
    en:{areas:['hours','opening','pool','gym','sauna','coworking','games','barbecue','gourmet','party room','common areas'],
        hidro:['hot tub','jacuzzi','spa','relax','fee','book'],
        convivio:['rubbish','trash','bin','elevator','delivery','luggage','parcel','pet','dog','fire','alarm','fine','front desk phone','rules']},
    es:{areas:['horario','piscina','gimnasio','sauna','coworking','juegos','parrilla','gourmet','salon de fiestas','areas comunes'],
        hidro:['hidromasaje','jacuzzi','spa','relax','tarifa','reservar'],
        convivio:['basura','ascensor','entrega','valija','equipaje','encomienda','mascota','perro','incendio','alarma','multa','porteria','reglas']}
  };

  ['pt','en','es'].forEach(function(l){
    var x=T[l], d=TXT[l]; if(!d) return;
    d.tela_areas=x.areas; d.tela_hidro=x.hidro; d.tela_convivio=x.convivio;
    SINONIMOS[l].areas=SIN[l].areas; SINONIMOS[l].hidro=SIN[l].hidro; SINONIMOS[l].convivio=SIN[l].convivio;
    /* "Piscinas e academia" fica com as fotos e os dias de limpeza; sai o que contradizia o condomínio */
    var z=d.tela_lazer; z.lead=x.lazer.lead;
    z.blocos=z.blocos.filter(function(b){
      if(b.foto==='predio-gourmet') return false;           /* agora em "O que você pode usar" */
      return !!(b.foto||b.duo||(b.ul&&JSON.stringify(b.ul).indexOf('24')>=0)); /* fotos e dias de limpeza */
    });
    z.blocos.forEach(function(b){
      if(b.duo&&b.duo[0]==='predio-academia'){ b.h=x.lazer.relaxH; b.p=x.lazer.relaxP; }
      if(b.duo&&b.duo[0]==='predio-squash'){ b.h=x.lazer.squashH; b.p=x.lazer.squashP; }
    });
    (d.tela_cozinha&&d.tela_cozinha.blocos||[]).forEach(function(b){ if(/lixo|rubbish|trash|garbage|\bbins?\b|basura/i.test(b.h||'')) b.p=x.lixo; });
  });
  SINONIMOS.pt.lazer=SINONIMOS.pt.lazer.filter(function(s){ return ['hidromassagem','spa','espaco relax'].indexOf(s)<0; });

  /* tópico a mais no menu, logo depois de "O prédio" (o render lê TOPICO_EXTRA) */
  TOPICO_EXTRA = { depois:'condominio',
    topico:{id:'convivencia', c:'#9A6B12', b:'#FBF1DC', telas:['areas','hidro','convivio']},
    txt:{pt:T.pt.tp, en:T.en.tp, es:T.es.tp},
    icone:"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 92'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#F6C667'/><stop offset='1' stop-color='#B9760F'/></linearGradient></defs><rect width='92' height='92' rx='28' fill='url(#g)'/><g fill='none' stroke='#fff' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'><path d='M27 68V30l19-9 19 9v38'/><path d='M20 68h52M40 68V56h12v12'/><path d='M38 38h2M52 38h2M38 47h2M52 47h2'/></g></svg>") };
})();
var TOPICO_EXTRA;
