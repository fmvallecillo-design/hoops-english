/*CONTENT-START*/
const CONTENT = {
  version: '2026-11-16',

  players: [
    {id:'mara',   name:'Aday Mara',              short:'Mara',   team:'Oklahoma City Thunder', num:'15', pos:'C',   flag:'🇪🇸', born:'2005-04-07', h:221, es:true},
    {id:'hugo',   name:'Hugo González',          short:'Hugo',   team:'Boston Celtics',        num:'28', pos:'G',   flag:'🇪🇸', born:'2006-02-05', h:198, es:true},
    {id:'aldama', name:'Santi Aldama',           short:'Aldama', team:'Dallas Mavericks',      num:'34', pos:'F-C', flag:'🇪🇸', born:'2001-01-10', h:213, es:true},
    {id:'pau',    name:'Pau Gasol',              short:'Pau',    team:'Leyenda de los Lakers', num:'16', pos:'F-C', flag:'🇪🇸', born:'1980-07-06', es:true, retired:true},
    {id:'luka',   name:'Luka Dončić',            short:'Luka',   team:'Los Angeles Lakers',    num:'77', pos:'G',   flag:'🇸🇮', born:'1999-02-28'},
    {id:'wemby',  name:'Victor Wembanyama',      short:'Wemby',  team:'San Antonio Spurs',     num:'1',  pos:'F-C', flag:'🇫🇷', born:'2004-01-04'},
    {id:'sga',    name:'Shai Gilgeous-Alexander',short:'SGA',    team:'Oklahoma City Thunder', num:'2',  pos:'G',   flag:'🇨🇦', born:'1998-07-12'},
    {id:'jokic',  name:'Nikola Jokić',           short:'Jokić',  team:'Denver Nuggets',        num:'15', pos:'C',   flag:'🇷🇸', born:'1995-02-19'},
    {id:'curry',  name:'Stephen Curry',          short:'Curry',  team:'Golden State Warriors', num:'30', pos:'G',   flag:'🇺🇸', born:'1988-03-14', h:188},
    {id:'lebron', name:'LeBron James',           short:'LeBron', team:'Philadelphia 76ers',    num:'23', pos:'F',   flag:'🇺🇸', born:'1984-12-30'},
    {id:'ant',    name:'Anthony Edwards',        short:'Ant',    team:'Minnesota Timberwolves',num:'5',  pos:'G',   flag:'🇺🇸', born:'2001-08-05', h:193}
  ],

  /* Medias de mediados de noviembre de 2026 (nba.com). Las tareas semanales pueden actualizarlas. */
  stats: {
    asOf: '2026-11-15',
    p: {
      luka:   {ppg:39.0},
      ant:    {ppg:33.3, rpg:4.8, apg:3.5},
      wemby:  {ppg:30.3, rpg:11.7, bpg:4.4},
      sga:    {ppg:29.7},
      curry:  {ppg:27.8, rpg:3.7, apg:3.9},
      jokic:  {ppg:23.7, rpg:10.5, apg:9.1},
      mara:   {ppg:8.1, rpg:5.9, bpg:1.9},
      aldama: {ppg:8.0, rpg:3.6}
    }
  },

  /* t: v verbo · pv verbo con partícula · adv adverbio · con conector · exp expresión · st lenguaje NBA
     court: true = sobre todo de baloncesto; false = de uso diario
     ex / ev: la expresión va entre llaves {…}; d: 3 distractores con la misma forma que lo de las llaves */
  chunks: [
    {id:'score', en:'score', past:'scored', es:'anotar, marcar', t:'v', court:false, tr:'pasado',
     ex:'Luka {scored} 53 points against Portland.', exEs:'Luka anotó 53 puntos contra Portland.', d:['grabbed','joined','blocked'],
     ev:'I {scored} two goals at school.', evEs:'Marqué dos goles en el cole.'},
    {id:'win', en:'win', past:'won', es:'ganar', t:'v', court:false, tr:'pasado', tip:'Irregular: win → won. Se gana un partido o un título: win the game.',
     ex:'The Knicks {won} the 2026 NBA title.', exEs:'Los Knicks ganaron el título de la NBA de 2026.', d:['scored','grabbed','blocked'],
     ev:'We {won} the game on Saturday.', evEs:'Ganamos el partido el sábado.'},
    {id:'lose', en:'lose', past:'lost', es:'perder', t:'v', court:false, tr:'pasado', tip:'Irregular: lose → lost.',
     ex:'The Thunder {lost} by one point to the Clippers.', exEs:'Los Thunder perdieron por un punto contra los Clippers.', d:['blocked','grabbed','joined'],
     ev:'I {lost} my keys yesterday.', evEs:'Ayer perdí mis llaves.'},
    {id:'miss', en:'miss', past:'missed', es:'fallar; perderse; echar de menos', t:'v', court:false, tr:'pasado',
     tip:'Miss tiene tres significados: fallar un tiro, perderse un partido y echar de menos a alguien.',
     ex:'Edwards {missed} many games last season.', exEs:'Edwards se perdió muchos partidos la temporada pasada.', d:['scored','grabbed','passed'],
     ev:'I {miss} my grandma.', evEs:'Echo de menos a mi abuela.'},
    {id:'grab', en:'grab', past:'grabbed', es:'coger, agarrar (rebotes)', t:'v', court:false, tr:'pasado',
     ex:'Wemby {grabbed} 24 rebounds.', exEs:'Wemby cogió 24 rebotes.', d:['scored','won','passed'],
     ev:'She {grabbed} her bag and ran.', evEs:'Cogió su mochila y salió corriendo.'},
    {id:'pass', en:'pass', past:'passed', es:'pasar; superar; aprobar', t:'v', court:false, tr:'pasado',
     tip:'Pass es pasar el balón, superar a alguien… y también aprobar un examen.',
     ex:'LeBron {passed} Jason Kidd in assists.', exEs:'LeBron superó a Jason Kidd en asistencias.', d:['scored','won','grabbed'],
     ev:'I {passed} my English exam!', evEs:'¡Aprobé mi examen de inglés!'},
    {id:'lead', en:'lead', past:'led', es:'liderar, llevar (a la victoria)', t:'v', court:false, tr:'pasado', tip:'Irregular: lead → led.',
     ex:'Brunson {led} the Knicks to the title.', exEs:'Brunson llevó a los Knicks al título.', d:['scored','grabbed','missed'],
     ev:'Our teacher {led} us to the museum.', evEs:'Nuestra profe nos llevó al museo.'},
    {id:'become', en:'become', past:'became', es:'convertirse en, llegar a ser', t:'v', court:false, tr:'pasado', tip:'Irregular: become → became.',
     ex:'Jokić {became} the second player with 200 triple-doubles.', exEs:'Jokić se convirtió en el segundo jugador con 200 triples-dobles.', d:['scored','grabbed','lost'],
     ev:'My cousin {became} a doctor.', evEs:'Mi primo se hizo médico.'},
    {id:'join', en:'join', past:'joined', es:'unirse a, fichar por, apuntarse', t:'v', court:false, tr:'pasado',
     ex:'LeBron {joined} the 76ers this summer.', exEs:'LeBron fichó por los 76ers este verano.', d:['scored','blocked','grabbed'],
     ev:'I {joined} the basketball team at school.', evEs:'Me apunté al equipo de baloncesto del cole.'},
    {id:'help', en:'help', past:'helped', es:'ayudar', t:'v', court:false, tr:'pasado',
     ex:'Mara {helped} Michigan win the title.', exEs:'Mara ayudó a Michigan a ganar el título.', d:['scored','missed','blocked'],
     ev:'My dad {helped} me with my homework.', evEs:'Mi padre me ayudó con los deberes.'},
    {id:'hit', en:'hit', past:'hit', es:'meter (un tiro), acertar; golpear', t:'v', court:false, tr:'pasado', tip:'Irregular y fácil: hit → hit, igual en pasado.',
     ex:'Mara {hit} his first NBA three-pointer.', exEs:'Mara metió su primer triple en la NBA.', d:['grabbed','won','passed'],
     ev:'The ball {hit} the window.', evEs:'La pelota dio en la ventana.'},
    {id:'make', en:'make', past:'made', es:'meter (canastas); hacer', t:'v', court:false, tr:'pasado', tip:'Irregular: make → made. En baloncesto, make a shot = meter un tiro.',
     ex:'Edwards {made} nine three-pointers in the opener.', exEs:'Edwards metió nueve triples en el primer partido.', d:['grabbed','won','lost'],
     ev:'I {made} a cake with my sister.', evEs:'Hice un bizcocho con mi hermana.'},
    {id:'beat', en:'beat', past:'beat', es:'ganar a, vencer', t:'v', court:false, tr:'pasado',
     tip:'Win + partido o título (win the game). Beat + rival (beat the Jazz).',
     ex:'The Mavericks {beat} the Jazz 112-100.', exEs:'Los Mavericks ganaron a los Jazz 112-100.', d:['scored','grabbed','joined'],
     ev:'I always {beat} my dad at cards.', evEs:'Siempre le gano a mi padre a las cartas.'},
    {id:'break', en:'break', past:'broke', es:'romper; batir (un récord)', t:'v', court:false, tr:'pasado', tip:'Break a record = batir un récord. Irregular: break → broke.',
     ex:"Jokić wants to {break} Westbrook's record.", exEs:'Jokić quiere batir el récord de Westbrook.', d:['score','grab','block'],
     ev:"Don't {break} the glass!", evEs:'¡No rompas el vaso!'},
    {id:'gethurt', en:'get hurt', past:'got hurt', es:'lesionarse, hacerse daño', t:'exp', court:false, tr:'pasado',
     ex:'Curry {got hurt}, so he will miss two weeks.', exEs:'Curry se lesionó, así que se perderá dos semanas.', d:['got better','won','scored'],
     ev:'I fell and {got hurt} in the park.', evEs:'Me caí y me hice daño en el parque.'},

    {id:'comeback', en:'come back', past:'came back', es:'volver; remontar', t:'pv', court:false, tr:'phrasal',
     tip:'En baloncesto también es remontar: a comeback win = una victoria remontando.',
     ex:'Aldama {came back} after knee surgery.', exEs:'Aldama volvió tras su operación de rodilla.', d:['grew up','showed off','gave up'],
     ev:'My mum {came back} from work late.', evEs:'Mi madre volvió tarde del trabajo.'},
    {id:'stepup', en:'step up', past:'stepped up', es:'dar un paso al frente', t:'pv', court:false, tr:'phrasal',
     ex:'With Edwards out, LaMelo Ball {stepped up}.', exEs:'Con Edwards de baja, LaMelo Ball dio un paso al frente.', d:['grew up','sat down','looked up'],
     ev:'When our captain was sick, I {stepped up}.', evEs:'Cuando nuestro capitán estaba malo, di un paso al frente.'},
    {id:'growup', en:'grow up', past:'grew up', es:'crecer, criarse', t:'pv', court:false, tr:'phrasal',
     ex:'Hugo {grew up} watching his parents play.', exEs:'Hugo creció viendo jugar a sus padres.', d:['came back','stepped up','sat out'],
     ev:'I {grew up} in Seville.', evEs:'Me crié en Sevilla.'},
    {id:'giveup', en:'give up', past:'gave up', es:'rendirse', t:'pv', court:false, tr:'phrasal',
     ex:'The Knicks never {gave up} in the Finals.', exEs:'Los Knicks nunca se rindieron en las Finales.', d:['grew up','sat out','picked up'],
     ev:"Don't {give up}, you can do it!", evEs:'¡No te rindas, tú puedes!'},
    {id:'sitout', en:'sit out', past:'sat out', es:'quedarse sin jugar', t:'pv', court:true, tr:'phrasal',
     ex:'Aldama {sat out} the game with a sore ankle.', exEs:'Aldama no jugó el partido por molestias en el tobillo.', d:['came back','grew up','stepped up'],
     ev:'Today I {sat out} the game.', evEs:'Hoy no he jugado el partido.'},
    {id:'bounceback', en:'bounce back', past:'bounced back', es:'recuperarse, reponerse', t:'pv', court:false, tr:'phrasal',
     ex:'After a bad loss, the Thunder {bounced back}.', exEs:'Tras una mala derrota, los Thunder se repusieron.', d:['grew up','sat out','picked up'],
     ev:'Bad test? You will {bounce back}.', evEs:'¿Un examen malo? Te recuperarás.'},
    {id:'takeover', en:'take over', past:'took over', es:'tomar el control (del partido)', t:'pv', court:false, tr:'phrasal',
     ex:'SGA {took over} in the third quarter.', exEs:'SGA tomó el control en el tercer cuarto.', d:['grew up','sat out','gave up'],
     ev:'My sister {took over} the TV again!', evEs:'¡Mi hermana se ha vuelto a adueñar de la tele!'},
    {id:'pullaway', en:'pull away', past:'pulled away', es:'escaparse en el marcador', t:'pv', court:true, tr:'phrasal',
     ex:'The Lakers {pulled away} in the third quarter.', exEs:'Los Lakers se escaparon en el marcador en el tercer cuarto.', d:['grew up','gave up','sat out'],
     ev:'The fastest runner {pulled away} from us.', evEs:'El corredor más rápido se nos escapó.'},
    {id:'pickup', en:'pick up', past:'picked up', es:'recoger; coger', t:'pv', court:false, tr:'phrasal',
     ex:'Mara will {pick up} more minutes now.', exEs:'Ahora Mara va a coger más minutos.', d:['give up','grow up','sit out'],
     ev:'Can you {pick me up} after school?', evEs:'¿Me recoges después del cole?'},
    {id:'keepgoing', en:'keep + -ing', past:'kept + -ing', es:'seguir (haciendo algo)', t:'pv', court:false, tr:'phrasal',
     tip:'Keep + verbo con -ing = seguir haciendo algo: keep going, keep trying, keep winning.',
     ex:'The Wolves {kept winning} without Edwards.', exEs:'Los Wolves siguieron ganando sin Edwards.', d:['grew up','sat out','stood up'],
     ev:"{Keep going}, you're almost there!", evEs:'¡Sigue, que ya casi estás!'},

    {id:'finally', en:'finally', es:'por fin, finalmente', t:'adv', court:false, tr:'mente',
     ex:'The Knicks {finally} won a title after 53 years.', exEs:'Los Knicks por fin ganaron un título después de 53 años.', d:['loudly','slowly','early'],
     ev:"{Finally}, it's the weekend!", evEs:'¡Por fin es fin de semana!'},
    {id:'almost', en:'almost', es:'casi', t:'adv', court:false, tr:'mente', tip:'Almost = nearly = casi.',
     ex:'Jokić {almost} had another triple-double.', exEs:'Jokić casi hizo otro triple-doble.', d:['loudly','slowly','early'],
     ev:'I {almost} missed the bus.', evEs:'Casi pierdo el autobús.'},
    {id:'only', en:'only', es:'solo', t:'adv', court:false, tr:'mente', tip:'Termina en -ly pero no es «-mente»: only = solo.',
     ex:'Aldama played {only} 13 minutes.', exEs:'Aldama jugó solo 13 minutos.', d:['loudly','finally','quickly'],
     ev:'I {only} have five minutes.', evEs:'Solo tengo cinco minutos.'},
    {id:'still', en:'still', es:'todavía, aún', t:'adv', court:false, tr:'mente',
     ex:'LeBron is 41, but he is {still} playing.', exEs:'LeBron tiene 41 años, pero todavía juega.', d:['loudly','nearly','early'],
     ev:'Are you {still} hungry?', evEs:'¿Todavía tienes hambre?'},
    {id:'again', en:'again', es:'otra vez, de nuevo', t:'adv', court:false, tr:'hablar',
     ex:'SGA won the MVP award {again}.', exEs:'SGA ganó el premio MVP otra vez.', d:['early','only','still'],
     ev:'Can you say that {again}, please?', evEs:'¿Puedes repetirlo, por favor?'},
    {id:'easily', en:'easily', es:'fácilmente', t:'adv', court:false, tr:'mente',
     ex:'The Thunder {easily} beat the Wizards 114-75.', exEs:'Los Thunder ganaron fácilmente a los Wizards 114-75.', d:['loudly','early','still'],
     ev:'She {easily} won the race.', evEs:'Ella ganó la carrera fácilmente.'},
    {id:'really', en:'really', es:'muy; de verdad', t:'adv', court:false, tr:'mente',
     tip:'Really + adjetivo = muy (really tall). Really + verbo = mucho, de verdad (I really like it).',
     ex:'Wemby is {really} tall.', exEs:'Wemby es muy alto.', d:['early','again','loudly'],
     ev:'I {really} like this song.', evEs:'Me gusta mucho esta canción.'},
    {id:'never', en:'never', es:'nunca', t:'adv', court:false, tr:'mente',
     ex:'LeBron had {never} played for the 76ers before.', exEs:'LeBron nunca había jugado en los 76ers.', d:['early','loudly','easily'],
     ev:'I {never} eat broccoli.', evEs:'Nunca como brócoli.'},
    {id:'quickly', en:'quickly', es:'rápidamente, rápido', t:'adv', court:false, tr:'mente',
     ex:'Ball and Edwards became friends {quickly}.', exEs:'Ball y Edwards se hicieron amigos rápidamente.', d:['loudly','nearly','still'],
     ev:'Come here {quickly}, look at this!', evEs:'¡Ven rápido, mira esto!'},
    {id:'early', en:'early', es:'pronto, temprano', t:'adv', court:false, tr:'mente', tip:'Termina en -ly pero no es «-mente»: early = pronto, temprano.',
     ex:'Curry left the game {early}, in the first quarter.', exEs:'Curry dejó el partido pronto, en el primer cuarto.', d:['only','still','never'],
     ev:'I wake up {early} on Mondays.', evEs:'Los lunes me levanto temprano.'},
    {id:'actually', en:'actually', es:'en realidad (¡no «actualmente»!)', t:'adv', court:false, tr:'falsos',
     tip:'Falso amigo: actually = en realidad. Para «actualmente» se dice right now o currently.',
     ex:'Hugo is {actually} only 20 years old.', exEs:'En realidad, Hugo solo tiene 20 años.', d:['early','loudly','quickly'],
     ev:"{Actually}, I don't like pizza.", evEs:'En realidad, no me gusta la pizza.'},
    {id:'rightnow', en:'right now', es:'ahora mismo, actualmente', t:'exp', court:false, tr:'falsos',
     ex:'{Right now}, the Lakers and the Spurs have the best record.', exEs:'Ahora mismo, los Lakers y los Spurs tienen el mejor balance.', d:['Early','Never','Again'],
     ev:"I'm busy {right now}.", evEs:'Ahora mismo estoy ocupado.'},

    {id:'but', en:'but', es:'pero', t:'con', court:false, tr:'conectores',
     ex:'Edwards scored 47 points, {but} the Wolves lost.', exEs:'Edwards anotó 47 puntos, pero los Wolves perdieron.', d:['so','because','if'],
     ev:'I like football, {but} I love basketball.', evEs:'Me gusta el fútbol, pero me encanta el baloncesto.'},
    {id:'so', en:'so', es:'así que, por eso', t:'con', court:false, tr:'conectores',
     ex:'The Thunder have many injuries, {so} Mara plays more.', exEs:'Los Thunder tienen muchos lesionados, así que Mara juega más.', d:['but','because','although'],
     ev:'It was raining, {so} we stayed home.', evEs:'Llovía, así que nos quedamos en casa.'},
    {id:'because', en:'because', es:'porque', t:'con', court:false, tr:'conectores',
     ex:'Aldama missed the game {because} his ankle was sore.', exEs:'Aldama se perdió el partido porque le molestaba el tobillo.', d:['but','so','although'],
     ev:"I'm happy {because} it's Friday.", evEs:'Estoy contento porque es viernes.'},
    {id:'although', en:'although', es:'aunque', t:'con', court:false, tr:'conectores',
     ex:'{Although} he is 38, Curry scored 41 points.', exEs:'Aunque tiene 38 años, Curry anotó 41 puntos.', d:['Because','So','But'],
     ev:'{Although} I was tired, I finished my homework.', evEs:'Aunque estaba cansado, terminé los deberes.'},
    {id:'while', en:'while', es:'mientras', t:'con', court:false, tr:'conectores',
     ex:'Edwards rests {while} his knee gets better.', exEs:'Edwards descansa mientras se le recupera la rodilla.', d:['but','so','although'],
     ev:'I listen to music {while} I study.', evEs:'Escucho música mientras estudio.'},
    {id:'however', en:'however', es:'sin embargo', t:'con', court:false, tr:'conectores',
     ex:'Curry played great. {However}, he got hurt in Houston.', exEs:'Curry jugaba genial. Sin embargo, se lesionó en Houston.', d:['Because','So','Although'],
     ev:"It's cold. {However}, I want ice cream.", evEs:'Hace frío. Sin embargo, quiero helado.'},
    {id:'after', en:'after', es:'después de', t:'con', court:false, tr:'conectores',
     ex:'{After} two years at UCLA, Mara moved to Michigan.', exEs:'Después de dos años en UCLA, Mara se fue a Michigan.', d:['Because','Although','While'],
     ev:'{After} dinner, we watch the game.', evEs:'Después de cenar, vemos el partido.'},
    {id:'since', en:'since', es:'desde', t:'con', court:false, tr:'conectores',
     ex:"It was the Knicks' first title {since} 1973.", exEs:'Fue el primer título de los Knicks desde 1973.', d:['while','because','during'],
     ev:'My grandpa has lived here {since} 1980.', evEs:'Mi abuelo vive aquí desde 1980.'},

    {id:'onfire', en:'on fire', es:'imparable, en racha', t:'exp', court:false, tr:'hablar',
     ex:'Luka is {on fire}: 40 points again!', exEs:'Luka está imparable: ¡otra vez 40 puntos!', d:['on time','on the bench','at home'],
     ev:"You're {on fire} today!", evEs:'¡Hoy estás que te sales!'},
    {id:'inarow', en:'in a row', es:'seguidos', t:'exp', court:false, tr:'stats', tip:'In a row = straight = seguidos: 11 straight wins.',
     ex:'The Spurs won 11 games {in a row}.', exEs:'Los Spurs ganaron 11 partidos seguidos.', d:['on time','at all','on fire'],
     ev:'It rained three days {in a row}.', evEs:'Llovió tres días seguidos.'},
    {id:'firsttime', en:'for the first time', es:'por primera vez', t:'exp', court:false, tr:'hablar',
     ex:'Mara made a three {for the first time} in the NBA.', exEs:'Mara metió un triple por primera vez en la NBA.', d:['in a row','on fire','at least'],
     ev:'I saw the sea {for the first time}.', evEs:'Vi el mar por primera vez.'},
    {id:'isout', en:'be out', past:'was out', es:'estar de baja; no estar (en casa)', t:'exp', court:false, tr:'hablar',
     ex:'Edwards {is out} until after Christmas.', exEs:'Edwards está de baja hasta después de Navidad.', d:['is tall','is a rookie','is on fire'],
     ev:"Mum {is out}, she's at the shop.", evEs:'Mamá ha salido, está en la tienda.'},
    {id:'noway', en:'No way!', es:'¡No puede ser! ¡Qué dices!', t:'exp', court:false, tr:'hablar',
     ex:'52 points and 24 rebounds? {No way!}', exEs:'¿52 puntos y 24 rebotes? ¡No puede ser!', d:['Good morning!','See you later!','Excuse me!'],
     ev:'{No way!} You did it!', evEs:'¡No puede ser! ¡Lo has conseguido!'},
    {id:'ithink', en:'I think…', es:'Creo que…', t:'exp', court:false, tr:'hablar',
     ex:'{I think} Luka will win the MVP.', exEs:'Creo que Luka ganará el MVP.', d:['I scored','I missed','I passed'],
     ev:"{I think} it's going to rain.", evEs:'Creo que va a llover.'},
    {id:'whatabout', en:'What about…?', es:'¿Y…? ¿Qué tal…?', t:'exp', court:false, tr:'hablar',
     ex:'Luka is amazing. {What about} Wemby?', exEs:'Luka es increíble. ¿Y Wemby?', d:['How many','How old','What time'],
     ev:'{What about} pizza for dinner?', evEs:'¿Qué tal pizza para cenar?'},
    {id:'alotof', en:'a lot of', es:'mucho, muchos', t:'exp', court:false, tr:'hablar',
     ex:'Luka scores {a lot of} points.', exEs:'Luka anota muchos puntos.', d:['a few','a bit of','a pair of'],
     ev:'We have {a lot of} homework.', evEs:'Tenemos muchos deberes.'},
    {id:'atleast', en:'at least', es:'al menos, por lo menos', t:'exp', court:false, tr:'hablar',
     ex:'Curry will miss {at least} two weeks.', exEs:'Curry se perderá al menos dos semanas.', d:['in a row','on fire','at all'],
     ev:'I sleep {at least} nine hours.', evEs:'Duermo al menos nueve horas.'},

    {id:'careerhigh', en:'career-high', es:'su récord personal (de toda su carrera)', t:'st', court:true, tr:'stats',
     tip:'Career-high = lo máximo de toda su carrera. Season-high = lo máximo de la temporada.',
     ex:'Mara scored a {career-high} 18 points.', exEs:'Mara anotó 18 puntos, su récord personal.', d:['triple-double','rookie','three-pointer']},
    {id:'doubledouble', en:'double-double', es:'doble-doble', t:'st', court:true, tr:'stats',
     tip:'Doble-doble: 10 o más en dos estadísticas, por ejemplo 11 puntos y 11 rebotes.',
     ex:'Mara had his first {double-double} against Phoenix.', exEs:'Mara hizo su primer doble-doble contra Phoenix.', d:['three-pointer','rookie','season']},
    {id:'tripledouble', en:'triple-double', es:'triple-doble', t:'st', court:true, tr:'stats',
     tip:'Triple-doble: 10 o más en tres estadísticas, normalmente puntos, rebotes y asistencias.',
     ex:'Jokić got his 200th {triple-double}.', exEs:'Jokić logró su triple-doble número 200.', d:['rookie','season','title']},
    {id:'averaging', en:'is averaging', past:'averaged', es:'promedia', t:'st', court:true, tr:'stats',
     ex:'Luka {is averaging} 39 points per game.', exEs:'Luka promedia 39 puntos por partido.', d:['is joining','is grabbing','is missing']},
    {id:'pergame', en:'per game', es:'por partido', t:'st', court:true, tr:'stats',
     ex:'Wemby blocks 4.4 shots {per game}.', exEs:'Wemby pone 4,4 tapones por partido.', d:['in a row','at least','on fire']},
    {id:'offthebench', en:'off the bench', es:'saliendo desde el banquillo', t:'st', court:true, tr:'stats',
     ex:'Hugo scored 13 points {off the bench}.', exEs:'Hugo anotó 13 puntos saliendo desde el banquillo.', d:['in a row','on fire','by the way']},
    {id:'rookie', en:'rookie', es:'novato (primera temporada)', t:'st', court:true, tr:'stats',
     ex:'Mara is a {rookie}: this is his first NBA season.', exEs:'Mara es novato: es su primera temporada en la NBA.', d:['veteran','champion','coach']},
    {id:'threepointer', en:'three-pointer', es:'triple', t:'st', court:true, tr:'stats', tip:'Three-pointer = three = triple. Ojo: triple-double es otra cosa.',
     ex:'Curry is famous for his {three-pointers}.', exEs:'Curry es famoso por sus triples.', d:['rebounds','blocks','injuries']},
    {id:'clutch', en:'clutch', es:'decisivo en los momentos clave', t:'st', court:true, tr:'stats',
     ex:'Brunson was {clutch} in the fourth quarter.', exEs:'Brunson fue decisivo en el último cuarto.', d:['tall','young','slow']},
    {id:'record', en:'record', es:'balance (victorias-derrotas); récord', t:'st', court:true, tr:'falsos',
     tip:'En la NBA, record también es el balance: 12-2 son 12 victorias y 2 derrotas.',
     ex:'The Lakers have a 12-2 {record}.', exEs:'Los Lakers tienen un balance de 12-2.', d:['title','rookie','injury']},
    {id:'injury', en:'injury', es:'lesión', t:'st', court:false, tr:'stats',
     ex:'Edwards has a knee {injury}.', exEs:'Edwards tiene una lesión de rodilla.', d:['rookie','record','title'],
     ev:'My grandpa has a back {injury}.', evEs:'Mi abuelo tiene una lesión de espalda.'}
  ],

  /* Lecturas. Marcado: [[idExpresión|texto]] expresión entrenable · {{texto|traducción}} glosa */
  readings: [
    {id:'mara-18', kind:'recap', date:'2026-11-07', players:['mara','pau'],
     title:"Mara's big night", kicker:'Thunder 114 · Wizards 75',
     box:[['PTS','18'],['REB','8'],['AST','3'],['BLK','3'],['FG','8-10']], boxNote:'Aday Mara contra Washington',
     predict:{q:'Antes de leer: Mara tiró 10 veces. ¿Cuántos tiros crees que metió?', o:['4','6','8','10'], a:2},
     rookie:[
      'Aday Mara is a [[rookie|rookie]] center for the Oklahoma City Thunder. He is from Zaragoza, in Spain, and he is 2.21 meters tall.',
      'On Saturday, November 7, the Thunder played the Washington Wizards. Mara {{started|salió de titular}} and he played [[really|really]] well. He [[score|scored]] a [[careerhigh|career-high]] 18 points. He [[make|made]] 8 of his 10 shots, and he [[hit|hit]] his first NBA three-pointer! He also had 8 rebounds, 3 assists and 3 {{blocks|tapones}}.',
      'The Thunder [[easily|easily]] [[beat|beat]] the Wizards, 114 to 75. And there is more: Mara has blocked [[atleast|at least]] one shot in each of his first 10 NBA games. Pau Gasol did {{the same thing|lo mismo}} when he was a rookie!'
     ],
     pro:[
      'Rookie center Aday Mara {{poured in|anotó, metió un montón de}} a [[careerhigh|career-high]] 18 points on {{8-for-10 shooting|8 de 10 en tiros}} as the Thunder {{routed|arrollaron}} Washington, 114-75. The 7-foot-3 Spaniard also {{knocked down|metió}} his first NBA three, [[grab|grabbed]] eight {{boards|rebotes}} and {{swatted|taponó}} three shots in 27 minutes.',
      'With several key players out with long-term [[injury|injuries]], Oklahoma City has been {{leaning on|apoyándose en}} its No. 12 pick, and he keeps {{delivering|cumpliendo}}. Mara has now blocked at least one shot in each of his first 10 career games, {{matching|igualando}} a streak Pau Gasol {{put together|logró}} as a rookie.'
     ],
     questions:[
      {q:'How many points did Mara score?', qes:'¿Cuántos puntos anotó Mara?', o:['18','8','10','114'], a:0, ev:'He scored a career-high 18 points.'},
      {q:'What did Mara do for the first time?', qes:'¿Qué hizo Mara por primera vez?', o:['He hit a three-pointer','He played in Spain','He won a title','He scored 50 points'], a:0, ev:'He hit his first NBA three-pointer!'},
      {q:'Who did the same thing as a rookie?', qes:'¿Quién hizo lo mismo cuando era novato?', o:['Pau Gasol','Luka Dončić','Victor Wembanyama','LeBron James'], a:0, ev:'Pau Gasol did the same thing when he was a rookie!'}
     ],
     sources:[
      {title:'NBA Fantasy: Week 4 fantasy rookie power rankings', url:'https://www.nba.com/news/nba-fantasy-week-4-fantasy-rookie-power-rankings'},
      {title:'Vídeo: Aday Mara records his first basket for the Thunder', url:'https://www.nba.com/watch/video/no-12-pick-aday-mara-records-his-first-basket-for-the-thunder'}
     ]},

    {id:'luka-53', kind:'recap', date:'2026-11-15', players:['luka'],
     title:'Luka is on fire', kicker:'Lakers 124 · Trail Blazers 118',
     box:[['PTS','53'],['PPG','39.0'],['REC','12-2']], boxNote:'Luka Dončić, primeros 12 partidos',
     predict:{q:'Antes de leer: ¿cuántos puntos crees que metió Luka contra Portland?', o:['33','43','53','63'], a:2},
     rookie:[
      'Luka Dončić is from Slovenia, but he speaks Spanish very well: he played for Real Madrid when he was a teenager. Now he plays for the Los Angeles Lakers, and he is [[onfire|on fire]].',
      'On November 6, Luka [[score|scored]] 53 points against the Portland Trail Blazers, and the Lakers won 124-118. It was his fourth game [[inarow|in a row]] with 40 points or more. Then he scored 32, 32 and 43 in his next three games.',
      'After 12 games, Luka [[averaging|is averaging]] 39 points [[pergame|per game]]. In the last 50 years, nobody has scored more points in the first 12 games of a season! [[rightnow|Right now]], the Lakers have a 12-2 [[record|record]], the best in the NBA, {{tied with|empatados con}} the Spurs.'
     ],
     pro:[
      'Luka Dončić is playing on another level. The Lakers star {{dropped|anotó}} a season-high 53 on Portland in an NBA Cup game, then {{kept rolling|siguió imparable}}: 32 in Atlanta, 32 in Milwaukee and 43 in Phoenix, where he also {{dished|repartió}} nine assists as L.A. improved to 12-2.',
      "Through 12 games he has {{piled up|acumulado}} 468 points, the most by any player over that {{stretch|tramo}} in the last half-century, {{edging|superando por poco a}} James Harden's 464. Luka also owns seven of the league's 28 forty-point games this season: one out of every four."
     ],
     questions:[
      {q:'Where did Luka play when he was a teenager?', qes:'¿Dónde jugó Luka cuando era adolescente?', o:['Real Madrid','FC Barcelona','Michigan','Dallas'], a:0, ev:'He played for Real Madrid when he was a teenager.'},
      {q:'How many points did he score against Portland?', qes:'¿Cuántos puntos anotó contra Portland?', o:['53','43','39','12'], a:0, ev:'On November 6, Luka scored 53 points against the Portland Trail Blazers.'},
      {q:"What was the Lakers' record after 14 games?", qes:'¿Qué balance tenían los Lakers después de 14 partidos?', o:['12-2','2-12','53-0','124-118'], a:0, ev:'Right now, the Lakers have a 12-2 record.'}
     ],
     sources:[
      {title:'Luka Dončić named Western Conference Player of the Week', url:'https://www.nba.com/lakers/news/luka-doncic-named-nba-western-conference-player-of-the-week'},
      {title:"Starting 5: What's trending in the East and West", url:'https://www.nba.com/news/starting-5-november-16-2026'}
     ]},

    {id:'wemby-52', kind:'record', date:'2026-11-04', players:['wemby'],
     title:'Wemby makes history', kicker:'Spurs 112 · Mavericks 111',
     box:[['PTS','52'],['REB','24'],['BLK','8'],['FINAL','112-111']], boxNote:'Victor Wembanyama contra Dallas',
     predict:{q:'Antes de leer: ¿cuántos rebotes crees que cogió Wemby?', o:['8','14','24','34'], a:2},
     rookie:[
      "Victor Wembanyama is from France. Fans call him ‘Wemby’. He is [[really|really]] tall, and he can do everything: shoot threes, pass and block shots. Last season, he was the Defensive Player of the Year.",
      'On November 4, the San Antonio Spurs played the Dallas Mavericks. Wemby [[score|scored]] 52 points, [[grab|grabbed]] 24 rebounds and blocked 8 shots! The game was very close, but the Spurs won 112-111.',
      'In the last 50 years, no player had a game with 50 points, 20 rebounds and 5 blocks. And Wemby was a little sick that week! [[noway|No way!]] After that game, the Spurs kept winning: they won 11 games [[inarow|in a row]].'
     ],
     pro:[
      'Victor Wembanyama turned a Wednesday night into a page of the record book. {{Battling a virus|luchando contra un virus}}, the reigning Defensive Player of the Year set career highs with 52 points and 24 rebounds and added eight blocks in a 112-111 {{thriller|partidazo}} against Dallas.',
      "He became the first player in 50 years to {{post|firmar}} at least 50 points, 20 rebounds and five blocks in the same game. It was the Spurs' sixth straight win, and the {{streak|racha}} was only getting started: a week later, they had won 11 [[inarow|in a row]]."
     ],
     questions:[
      {q:'Where is Wemby from?', qes:'¿De dónde es Wemby?', o:['France','Spain','Canada','Slovenia'], a:0, ev:'Victor Wembanyama is from France.'},
      {q:'How many shots did he block?', qes:'¿Cuántos tiros taponó?', o:['8','24','52','5'], a:0, ev:'Wemby scored 52 points, grabbed 24 rebounds and blocked 8 shots!'},
      {q:'Who won the game?', qes:'¿Quién ganó el partido?', o:['The Spurs, by one point','The Mavericks, by one point','The Spurs, by 52 points','The Mavericks, by 11 points'], a:0, ev:'The game was very close, but the Spurs won 112-111.'}
     ],
     sources:[
      {title:'Victor Wembanyama sets career-highs as Spurs top Mavs for 6th straight win', url:'https://www.nba.com/news/spurs-victor-wembanyama-52-points-mavericks'},
      {title:"Vídeo: Fantastic Finish, Wemby's historic night", url:'https://www.nba.com/watch/video/dal-sas-fantastic-finish'}
     ]},

    {id:'hugo-bio', kind:'bio', date:'2026-11-16', players:['hugo','luka'],
     title:'Hugo: born into a basketball family', kicker:'Boston Celtics · #28',
     box:[['NO.','28'],['HT','1.98 m'],['DRAFT','#28'],['BORN','2006']], boxNote:'Hugo González',
     predict:{q:'Antes de leer: ¿a qué edad crees que debutó Hugo con el primer equipo del Real Madrid?', o:['14','16','18','20'], a:1},
     rookie:[
      'Hugo González [[growup|grew up]] in Madrid, in a basketball family. His dad, Paco, and his mum, Montserrat, were professional players. Hugo’s first basketball memories are of watching them play.',
      'When he was nine, he [[join|joined]] Real Madrid. He was [[only|only]] 16 when he played his first game for the first team. In the history of the club, only three players were younger. The youngest of all? Luka Dončić!',
      'In June 2025, Hugo won the Spanish league with Real Madrid. A few hours later, the Boston Celtics picked him in the NBA Draft. What a day! Now he is 20, he wears number 28, and he is a great defender. He is [[still|still]] learning, but the Celtics {{believe in him|confían en él}}.'
     ],
     pro:[
      "Hugo González has basketball in his {{DNA|ADN}}: both of his parents played professionally for Estudiantes. He came up through Real Madrid's youth system and made his senior debut at 16 years, 7 months and 27 days, the fourth-youngest in club history. The record belongs to Luka Dončić.",
      'On June 25, 2025, he {{lifted|levantó}} the league trophy with Madrid, and just a few hours later Boston made him the 28th pick, the first Spaniard the Celtics had ever drafted. Fun fact: at the Draft {{Combine|pruebas físicas del draft}}, his hands measured 10.25 inches, {{tied for|empatado como}} the second-largest in Combine history.'
     ],
     questions:[
      {q:"What did Hugo's parents do?", qes:'¿A qué se dedicaban los padres de Hugo?', o:['They were basketball players','They were teachers','They were NBA coaches','They were doctors'], a:0, ev:'His dad, Paco, and his mum, Montserrat, were professional players.'},
      {q:"How old was Hugo in his first game for Real Madrid's first team?", qes:'¿Cuántos años tenía Hugo en su primer partido con el primer equipo?', o:['16','9','20','28'], a:0, ev:'He was only 16 when he played his first game for the first team.'},
      {q:'What happened on the same day in June 2025?', qes:'¿Qué pasó el mismo día de junio de 2025?', o:['He won the league and he was drafted','He scored 50 points','He met Luka Dončić','He lost the final'], a:0, ev:'In June 2025, Hugo won the Spanish league with Real Madrid. A few hours later, the Boston Celtics picked him in the NBA Draft.'}
     ],
     sources:[
      {title:'Five Facts: Hugo Gonzalez', url:'https://www.nba.com/celtics/news/sidebar-offseason-20250724-five-facts-hugo-gonzalez'},
      {title:'2025 NBA Draft Profile: Hugo González', url:'https://www.nba.com/draft/2025/prospects/hugo-gonzalez'}
     ]},

    {id:'sga-mvp', kind:'bio', date:'2026-11-13', players:['sga','mara'],
     title:'SGA is chasing history', kicker:'Oklahoma City Thunder · #2',
     box:[['MVP','2'],['PPG','29.7'],['MAX','43']], boxNote:'Shai Gilgeous-Alexander, 2026-27',
     predict:{q:'Antes de leer: ¿cuántos MVP seguidos lleva SGA?', o:['1','2','3','4'], a:1},
     rookie:[
      "Shai Gilgeous-Alexander is from Canada. Everybody calls him SGA. He plays for the Oklahoma City Thunder, Aday Mara's team!",
      'In 2025, SGA [[win|won]] the MVP award, and the Thunder won the NBA title. In 2026, he won the MVP award [[again|again]]. Now he wants to win it three times [[inarow|in a row]]. The last player to do that was Larry Bird, almost 40 years ago!',
      'This season, the Thunder have [[alotof|a lot of]] injured players, [[so|so]] SGA has to do even more. On November 2, he scored 43 points, and the Thunder won 117-112 in Cleveland.'
     ],
     pro:[
      'Shai Gilgeous-Alexander is {{chasing history|persiguiendo la historia}}. In May, the Thunder guard became just the 14th player to win {{back-to-back|consecutivos}} MVP awards, and no one has won three straight since Larry Bird did it from 1984 to 1986. He was also the 2025-26 Clutch Player of the Year after leading the league in [[clutch|clutch]] points.',
      'This season he has had to {{carry a heavier load|cargar con más peso}}: Oklahoma City has lost Jalen Williams, Cason Wallace and Chet Holmgren to long-term [[injury|injuries]]. SGA has answered with 29.7 points [[pergame|per game]], including a season-high 43 in a 117-112 {{escape|victoria apurada}} at Cleveland.'
     ],
     questions:[
      {q:'Where is SGA from?', qes:'¿De dónde es SGA?', o:['Canada','The USA','France','Serbia'], a:0, ev:'Shai Gilgeous-Alexander is from Canada.'},
      {q:'How many MVP awards has he won?', qes:'¿Cuántos premios MVP ha ganado?', o:['Two','Three','One','Four'], a:0, ev:'In 2025, SGA won the MVP award… In 2026, he won the MVP award again.'},
      {q:'Why does SGA have to do more this season?', qes:'¿Por qué SGA tiene que hacer más esta temporada?', o:['Many teammates are injured','He is a rookie','He changed teams','He is 41 years old'], a:0, ev:'This season, the Thunder have a lot of injured players, so SGA has to do even more.'}
     ],
     sources:[
      {title:'Shai Gilgeous-Alexander becomes the 14th player to win back-to-back Kia NBA MVPs', url:'https://www.nba.com/news/shai-gilgeous-alexander-kia-mvp-2025-26'},
      {title:'Kia MVP Ladder: Luka Dončić, Victor Wembanyama lead the way', url:'https://www.nba.com/news/kia-mvp-ladder-nov-13-2026'}
     ]},

    {id:'aldama-back', kind:'recap', date:'2026-11-06', players:['aldama'],
     title:'Aldama is back!', kicker:'Mavericks 112 · Jazz 100',
     box:[['MIN','13'],['PTS','8'],['REB','9'],['OREB','4']], boxNote:'Santi Aldama en su debut con Dallas',
     predict:{q:'Antes de leer: Aldama jugó solo 13 minutos. ¿Cuántos rebotes crees que cogió?', o:['2','5','9','15'], a:2},
     rookie:[
      'Santi Aldama is from Gran Canaria, and he is 2.13 meters tall. Last March, he had surgery on his right knee, and he couldn’t play for many months. This summer, the Memphis Grizzlies {{traded|traspasaron}} him to the Dallas Mavericks.',
      'On November 6, he [[finally|finally]] played his first game for Dallas, against the Utah Jazz. Santi [[comeback|came back]] in style! Just 34 seconds after he came in, he [[grab|grabbed]] a rebound and scored. He played [[only|only]] 13 minutes, but he had 8 points and 9 rebounds. That was more rebounds than any Jazz player!',
      'The Mavericks [[beat|beat]] the Jazz 112-100. After the game, Santi was very happy. “I’m just honestly happy to be out there,” he said.'
     ],
     pro:[
      'After almost eight months {{on the sidelines|sin jugar}}, Santi Aldama {{wasted no time|no perdió el tiempo}} in Dallas. The 7-footer {{checked in|entró en pista}} with about eight minutes left in the second quarter and, 34 seconds later, {{cleaned up|aprovechó}} an offensive rebound for his first {{bucket|canasta}} as a Maverick. On the next trip down the floor, he found P.J. Washington for a three.',
      "In 13 minutes [[offthebench|off the bench]], Aldama finished with eight points and nine {{boards|rebotes}}, more than any Jazz player, as Dallas [[pullaway|pulled away]] for a 112-100 win. Cooper Flagg and Kyrie Irving [[takeover|took over]] in the third quarter, combining for 21 of the team's next 22 points."
     ],
     questions:[
      {q:"Why couldn't Aldama play for many months?", qes:'¿Por qué Aldama no pudo jugar durante muchos meses?', o:['He had knee surgery','He was on holiday','He was a rookie','He was playing in Spain'], a:0, ev:'Last March, he had surgery on his right knee.'},
      {q:'How many rebounds did he grab?', qes:'¿Cuántos rebotes cogió?', o:['9','8','13','34'], a:0, ev:'He played only 13 minutes, but he had 8 points and 9 rebounds.'},
      {q:'Who won the game?', qes:'¿Quién ganó el partido?', o:['The Mavericks','The Jazz','The Grizzlies','Nobody, it was a tie'], a:0, ev:'The Mavericks beat the Jazz 112-100.'}
     ],
     sources:[
      {title:'Santi Aldama impressive in his first game with Mavericks', url:'https://www.nba.com/mavs/news/santi-aldama-was-very-impressive-in-his-first-game-with-mavericks'},
      {title:'Mavericks acquire Santi Aldama from Grizzlies', url:'https://www.nba.com/news/mavericks-grizzlies-santi-aldama-trade'}
     ]},

    {id:'jokic-200', kind:'record', date:'2026-11-04', players:['jokic'],
     title:'The triple-double machine', kicker:'Denver Nuggets · #15',
     box:[['TRIPLE-DOUBLES','201'],['RECORD','209'],['MVP','3']], boxNote:'Nikola Jokić, a 4 de noviembre',
     predict:{q:'Antes de leer: ¿cuántos triples-dobles crees que tiene Westbrook, el récord?', o:['109','159','209','309'], a:2},
     rookie:[
      'Nikola Jokić is from Serbia and plays for the Denver Nuggets. He is a center, but he passes like a point guard. He has won the MVP award three times.',
      'Jokić is famous for his [[tripledouble|triple-doubles]]: 10 or more points, 10 or more rebounds and 10 or more assists in the same game. On October 28, against New Orleans, he [[become|became]] the second player in history with 200 triple-doubles.',
      'A week later, against Toronto, he got number 201: 32 points, 10 rebounds and 11 assists. And he did it in [[only|only]] three quarters! The record is 209, by Russell Westbrook. Jokić needs eight more to {{tie|igualar}} it. [[ithink|I think]] he will [[break|break]] the record this season. [[whatabout|What about]] you?'
     ],
     pro:[
      'Nikola Jokić keeps {{stuffing the stat sheet|llenando la hoja de estadísticas}} like nobody else. The three-time MVP joined Russell Westbrook as the only players with 200 career triple-doubles when he did it again in a win over New Orleans.',
      "He didn't {{slow down|bajar el ritmo}}. Against Toronto, he {{piled up|acumuló}} 32 points, 10 rebounds and 11 assists before the fourth quarter even started, the 90th time he has reached a triple-double {{inside|dentro de}} three quarters. Westbrook's all-time {{mark|marca}} of 209 is now {{within reach|al alcance}}."
     ],
     questions:[
      {q:'What is a triple-double?', qes:'¿Qué es un triple-doble?', o:['10 or more in three stats in one game','Three wins in a row','Three three-pointers','Three MVP awards'], a:0, ev:'10 or more points, 10 or more rebounds and 10 or more assists in the same game.'},
      {q:'Who has the record?', qes:'¿Quién tiene el récord?', o:['Russell Westbrook','Nikola Jokić','LeBron James','Victor Wembanyama'], a:0, ev:'The record is 209, by Russell Westbrook.'},
      {q:'How many quarters did Jokić need against Toronto?', qes:'¿Cuántos cuartos necesitó Jokić contra Toronto?', o:['Three','Four','Two','One'], a:0, ev:'And he did it in only three quarters!'}
     ],
     sources:[
      {title:'Nikola Jokić becomes second player to post 200 triple-doubles', url:'https://www.nba.com/news/nikola-jokic-becomes-second-player-to-post-200-triple-doubles'},
      {title:"Visualizing the Game: Nikola Jokić's 200 triple-doubles", url:'https://www.nba.com/news/visualizing-game-nikola-jokic-200-triple-doubles'}
     ]},

    {id:'curry-41', kind:'recap', date:'2026-11-12', players:['curry','lebron'],
     title:'Steph at 38: still on fire', kicker:'Warriors 124 · Magic 119 (OT)',
     box:[['PTS','41'],['REB','6'],['AST','6'],['FINAL','124-119']], boxNote:'Stephen Curry contra Orlando',
     predict:{q:'Antes de leer: Curry tiene 38 años. ¿Cuántos puntos crees que metió contra Orlando?', o:['21','31','41','51'], a:2},
     rookie:[
      'Stephen Curry is 38 years old, [[but|but]] he can [[still|still]] shoot like nobody else. On November 7, the Golden State Warriors played the Orlando Magic. The game went to {{overtime|la prórroga}}.',
      'Curry [[score|scored]] 41 points, and 19 of them came in the fourth quarter and overtime. The Warriors won 124-119. It was his 16th game with 40 points or more after his 35th birthday. That is the most in NBA history, more than LeBron James!',
      'Sadly, there was bad news four days later. Curry [[gethurt|got hurt]] in a game against Houston. He has a muscle injury, and he will miss [[atleast|at least]] two weeks. {{Get well soon|Recupérate pronto}}, Steph!'
     ],
     pro:[
      '{{Age is just a number|La edad es solo un número}} for Stephen Curry. The 38-year-old {{caught fire|se encendió}} late against Orlando, {{pouring in|anotando}} 19 of his 41 points in the fourth quarter and overtime. In the final three minutes of {{regulation|tiempo reglamentario}}, all four of his baskets either tied the game or put Golden State in front.',
      'The Warriors won 124-119, and Curry {{set a new mark|estableció una nueva marca}}: his 16th 40-point game since turning 35, {{breaking a tie|desempatando}} with LeBron James. [[however|However]], the hot streak hit a wall four days later, when an {{oblique|oblicuo, un músculo del costado}} tear in Houston {{sidelined|apartó de las pistas}} him for [[atleast|at least]] two weeks.'
     ],
     questions:[
      {q:'How old is Curry?', qes:'¿Cuántos años tiene Curry?', o:['38','35','41','16'], a:0, ev:'Stephen Curry is 38 years old.'},
      {q:'Who won the game?', qes:'¿Quién ganó el partido?', o:['The Warriors','The Magic','The Rockets','The Lakers'], a:0, ev:'The Warriors won 124-119.'},
      {q:'What happened against Houston?', qes:'¿Qué pasó contra Houston?', o:['He got hurt','He scored 41 points','He won the title','He joined Houston'], a:0, ev:'Curry got hurt in a game against Houston.'}
     ],
     sources:[
      {title:'Stephen Curry scores 41 points, powers Warriors past Magic in overtime thriller', url:'https://www.nba.com/warriors/news/gameday-recap-20261107'},
      {title:'Warriors star Stephen Curry out at least 2 weeks', url:'https://www.nba.com/news/stephen-curry-out-abdominal-soreness'}
     ]},

    {id:'mara-bio', kind:'bio', date:'2026-11-16', players:['mara','pau'],
     title:'From Zaragoza to the NBA', kicker:'Oklahoma City Thunder · #15',
     box:[['PTS','12.1'],['REB','6.8'],['BLK','2.6']], boxNote:'Aday Mara en Michigan, 2025-26',
     predict:{q:'Antes de leer: ¿en qué universidad crees que jugó Mara antes de Michigan?', o:['Duke','UCLA','Kentucky','Gonzaga'], a:1},
     rookie:[
      'Aday Mara was born in Zaragoza on April 7, 2005. As a teenager, he played for his hometown team, Basket Zaragoza. Then he moved to the United States to study and play basketball.',
      'First, he played two seasons at UCLA, in Los Angeles. [[after|After]] that, he [[join|joined]] the University of Michigan. There, he [[become|became]] a star: he was the best defender in his conference, and he [[help|helped]] Michigan win the college championship in 2026.',
      'In June 2026, the Thunder picked him with the 12th pick of the NBA Draft. Mara is 2.21 meters tall, but he is [[actually|actually]] very quick on his feet. His idols? The Gasol brothers, Pau and Marc.'
     ],
     pro:[
      "Long before he heard his name called at No. 12, Aday Mara had built an impressive {{résumé|currículum}}. After two quiet seasons [[offthebench|off the bench]] at UCLA, the Zaragoza native {{transferred|se cambió}} to Michigan and grew into the Big Ten's Defensive Player of the Year.",
      'He was the {{anchor|pilar}} of a Wolverines team that won both the Big Ten and NCAA tournaments, [[averaging|averaging]] 12.1 points, 6.8 rebounds and 2.6 blocks [[pergame|per game]]. {{Scouts|Los ojeadores}} love his size, but what really {{stands out|destaca}} is his footwork: he moves like a much smaller player.'
     ],
     questions:[
      {q:'Where did Mara play for two seasons before Michigan?', qes:'¿Dónde jugó Mara dos temporadas antes de Michigan?', o:['UCLA','Duke','Real Madrid','The Thunder'], a:0, ev:'First, he played two seasons at UCLA, in Los Angeles.'},
      {q:'What did Michigan win in 2026?', qes:'¿Qué ganó Michigan en 2026?', o:['The college championship','The NBA title','The Euroleague','The Olympics'], a:0, ev:'He helped Michigan win the college championship in 2026.'},
      {q:"Who are Mara's idols?", qes:'¿Quiénes son los ídolos de Mara?', o:['Pau and Marc Gasol','LeBron and Curry','Luka and Jokić','His teachers'], a:0, ev:'His idols? The Gasol brothers, Pau and Marc.'}
     ],
     sources:[
      {title:'2026 NBA Draft Profile: Aday Mara', url:'https://www.nba.com/draft/2026/prospects/aday-mara'},
      {title:'Vídeo: Thunder select Aday Mara at No. 12 overall', url:'https://www.nba.com/watch/video/2026-nba-draft-thunder-select-aday-mara-at-no-12-overall'}
     ]},

    {id:'ant-45', kind:'recap', date:'2026-11-12', players:['ant'],
     title:'Ant joins Wilt and Jordan', kicker:'Timberwolves 131 · Heat 106',
     box:[['PTS','45'],['REB','10'],['3PM','9'],['FINAL','131-106']], boxNote:'Anthony Edwards en el primer partido',
     predict:{q:'Antes de leer: ¿cuántos triples crees que metió Ant en el primer partido?', o:['3','6','9','12'], a:2},
     rookie:[
      'Anthony Edwards, or ‘Ant’, plays for the Minnesota Timberwolves. On opening night, the Wolves played the Miami Heat and their new star, Giannis Antetokounmpo.',
      'Ant was amazing: he [[score|scored]] 45 points and he [[make|made]] nine three-pointers. The Wolves won 131-106. It was the second time he scored 40 or more on opening night. [[only|Only]] two other players did that: Wilt Chamberlain and Michael Jordan!',
      'Five days later, he scored 47 against Cleveland, [[but|but]] the Wolves lost. Then came bad news: Ant needed surgery on his knee, and he [[isout|is out]] until after Christmas. [[however|However]], the Wolves [[keepgoing|keep winning]]: they are 9-3.'
     ],
     pro:[
      "Anthony Edwards opened 2026-27 in style. With LaMelo Ball as his new {{backcourt partner|compañero en el perímetro}}, Ant {{torched|destrozó}} Miami for 45 points and 10 rebounds, {{knocking down|metiendo}} nine threes in a 131-106 win that {{spoiled|le aguó}} Giannis Antetokounmpo's Heat debut.",
      "That made him only the third player with two 40-point season openers, joining Wilt Chamberlain and Michael Jordan. He followed it with 47 in an overtime loss at Cleveland, and then came the {{setback|contratiempo}}: surgery on his right knee. The Wolves haven't panicked, though. Playing {{by committee|entre todos}}, they have climbed to 9-3."
     ],
     questions:[
      {q:'How many three-pointers did Ant make in the opener?', qes:'¿Cuántos triples metió Ant en el primer partido?', o:['9','45','3','10'], a:0, ev:'He scored 45 points and he made nine three-pointers.'},
      {q:'Who are the other two players with two 40-point openers?', qes:'¿Quiénes son los otros dos jugadores con dos estrenos de 40 puntos?', o:['Wilt Chamberlain and Michael Jordan','LeBron James and Kobe Bryant','Curry and Durant','Luka and Wemby'], a:0, ev:'Only two other players did that: Wilt Chamberlain and Michael Jordan!'},
      {q:'Why is Ant out?', qes:'¿Por qué está de baja Ant?', o:['He had knee surgery','He is sick','He is on holiday','He changed teams'], a:0, ev:'Ant needed surgery on his knee, and he is out until after Christmas.'}
     ],
     sources:[
      {title:"Ant, Wilt and Jordan: Timberwolves' star joins a small, elite opening-night scoring club", url:'https://www.nba.com/news/ant-wilt-and-jordan-timberwolves-star-joins-a-small-elite-opening-night-scoring-club'},
      {title:'Anthony Edwards needs procedure on right knee', url:'https://www.nba.com/news/reports-anthony-edwards-to-undergo-arthroscopic-procedure-on-right-knee-miss-up-to-two-months'}
     ]},

    {id:'lebron-24', kind:'bio', date:'2026-11-15', players:['lebron'],
     title:"LeBron's 24th season", kicker:'Philadelphia 76ers · #23',
     box:[['SEASON','24th'],['TITLES','4'],['NO.','23'],['BORN','1984']], boxNote:'LeBron James',
     predict:{q:'Antes de leer: ¿en qué equipo crees que juega LeBron esta temporada?', o:['Lakers','76ers','Heat','Cavaliers'], a:1},
     rookie:[
      'LeBron James is 41 years old, and he is [[still|still]] playing in the NBA. This is his 24th season. Nobody in history has played 24 seasons before!',
      'LeBron is the best scorer in NBA history: he has more points than any other player. He [[win|won]] four NBA titles with three different teams: Miami, Cleveland and Los Angeles.',
      'This summer, he left the Lakers and he [[join|joined]] the Philadelphia 76ers. He says it is his ‘last decision’. He is a great passer, too. This month, he [[pass|passed]] Jason Kidd, and now he is third in history in assists.'
     ],
     pro:[
      "No one has ever done what LeBron James is doing in 2026-27: playing a 24th NBA season. After eight years with the Lakers, the league's all-time leading scorer chose Philadelphia over Miami and Cleveland, signing a two-year deal and calling it his ‘last decision’ after {{seriously considering|pensar seriamente en}} retirement.",
      'In Philly he shares the floor with Joel Embiid and Tyrese Maxey, and the {{milestones|hitos}} keep coming. He recently {{dished out|repartió}} his 12,092nd career assist to pass Jason Kidd for third place on the all-time list.'
     ],
     questions:[
      {q:'How many seasons has LeBron played, counting this one?', qes:'¿Cuántas temporadas lleva LeBron, contando esta?', o:['24','41','4','8'], a:0, ev:'This is his 24th season.'},
      {q:'Which team does he play for now?', qes:'¿En qué equipo juega ahora?', o:['The 76ers','The Lakers','The Heat','The Cavaliers'], a:0, ev:'This summer, he left the Lakers and he joined the Philadelphia 76ers.'},
      {q:'Who did he pass in assists?', qes:'¿A quién superó en asistencias?', o:['Jason Kidd','Kobe Bryant','Stephen Curry','Nikola Jokić'], a:0, ev:'This month, he passed Jason Kidd, and now he is third in history in assists.'}
     ],
     sources:[
      {title:'LeBron James heads back East, signs deal with 76ers', url:'https://www.nba.com/news/lebron-james-free-agency-sixers-2026'},
      {title:'Big milestones to watch across the NBA in 2026-27', url:'https://www.nba.com/news/2026-27-nba-milestones-to-watch'}
     ]},

    {id:'pau-legend', kind:'bio', date:'2026-11-16', players:['pau'],
     title:'Pau Gasol, a legend', kicker:'Lakers · #16 retirado',
     box:[['TITLES','2'],['ALL-STAR','6'],['SEASONS','18'],['NO.','16']], boxNote:'Pau Gasol en la NBA',
     predict:{q:'Antes de leer: ¿cuántos anillos de la NBA crees que ganó Pau?', o:['0','1','2','5'], a:2},
     rookie:[
      'Pau Gasol is a legend of Spanish basketball. He was born in Barcelona in 1980. In 2001, he [[join|joined]] the Memphis Grizzlies, and he was the Rookie of the Year.',
      'In 2008, he moved to the Los Angeles Lakers. There, he played next to Kobe Bryant, and together they [[win|won]] two NBA titles [[inarow|in a row]], in 2009 and 2010. Pau played 18 seasons in the NBA, and he was an All-Star six times.',
      'With Spain, he won the World Cup in 2006 and three European championships. In 2023, the Lakers {{retired his number|retiraron su dorsal}} 16, so no Laker will wear it [[again|again]]. That same year, he entered the {{Hall of Fame|Salón de la Fama}}.'
     ],
     pro:[
      'Few international players have opened as many doors as Pau Gasol. Taken third overall in 2001, he was an {{instant hit|éxito inmediato}} in Memphis and won Rookie of the Year. A trade in February 2008 sent him to Los Angeles, where his partnership with Kobe Bryant produced {{back-to-back|consecutivos}} championships.',
      "His list of achievements is long: six All-Star selections, four All-NBA teams, a FIBA World Championship with MVP honors, three EuroBasket gold medals and two Olympic silver medals. In March 2023, his No. 16 was {{raised to the rafters|subido al techo del pabellón}}, right next to Kobe's numbers."
     ],
     questions:[
      {q:'When did Pau win his two NBA titles?', qes:'¿Cuándo ganó Pau sus dos títulos de la NBA?', o:['2009 and 2010','2001 and 2008','2006 and 2023','2019 and 2020'], a:0, ev:'Together they won two NBA titles in a row, in 2009 and 2010.'},
      {q:'Who did he play with in Los Angeles?', qes:'¿Con quién jugó en Los Ángeles?', o:['Kobe Bryant','LeBron James','Luka Dončić','Stephen Curry'], a:0, ev:'There, he played next to Kobe Bryant.'},
      {q:'What did the Lakers do in 2023?', qes:'¿Qué hicieron los Lakers en 2023?', o:['They retired his number 16','They traded him','They signed him again','They lost the final'], a:0, ev:'In 2023, the Lakers retired his number 16.'}
     ],
     sources:[
      {title:'Pau Gasol forges new NBA path for international prospects on his way to Hall of Fame', url:'https://www.nba.com/news/pau-gasol-hall-of-fame-profile-2023'},
      {title:"Lakers retire Pau Gasol's No. 16 jersey during halftime ceremony", url:'https://www.nba.com/news/lakers-retire-pau-gasol-no-16-jersey'}
     ]}
  ],

  trucos: [
    {id:'scout', icon:'🔎', title:'Lee como un scout', sub:'Antes, durante y después de leer',
     body:[
      'Antes de leer: mira el título, los nombres y los números. Pregúntate qué pasó.',
      'Mientras lees: no te pares en cada palabra. Si una no la entiendes, termina la frase y adivínala por el contexto. Tócala solo si sigues perdido.',
      'Al terminar: cuéntalo en una frase con tus palabras, por ejemplo: Mara scored 18 points and the Thunder won.'
     ],
     ex:[['Wemby swatted eight shots.','Por el contexto (Wemby, eight shots), swatted debe de ser taponar.']],
     checks:[
      {q:'Lees «Wemby swatted eight shots» y no conoces swatted. ¿Qué haces primero?', o:['Sigo leyendo y lo adivino por el contexto','Paro y busco en el diccionario','Dejo de leer','Me salto el párrafo entero'], a:0},
      {q:'¿Qué miras antes de empezar una crónica?', o:['El título, los nombres y los números','La última palabra','Nada','Las comas'], a:0},
      {q:'Has terminado de leer. ¿Qué te ayuda más a recordarlo?', o:['Contarlo en una frase con mis palabras','Leerlo otra vez sin pensar','Contar las palabras','Cerrar la app'], a:0}
     ]},
    {id:'gemelas', icon:'👯', title:'Palabras gemelas', sub:'Se parecen al español y significan lo mismo',
     body:[
      'Muchas palabras inglesas se parecen al español: incredible es increíble, spectacular es espectacular, champion es campeón.',
      'Fíjate en las terminaciones: -tion es -ción (position, posición), -ous es -oso (famous, famoso), -ic es -ico (historic, histórico), -ity es -idad (quality, calidad).',
      'Si una palabra larga se parece a una española, prueba ese significado y mira si la frase tiene sentido. Si no lo tiene, puede ser un falso amigo.'
     ],
     ex:[['incredible','increíble'],['spectacular','espectacular'],['historic','histórico'],['defense','defensa'],['famous','famoso'],['position','posición']],
     checks:[
      {q:'«Wemby had a historic night.» ¿Qué significa historic?', o:['histórico','histérico','historia','aburrido'], a:0},
      {q:'«Mara’s position is center.» ¿Qué significa position?', o:['posición','poción','pasión','postre'], a:0},
      {q:'«Curry is famous for his threes.» ¿Qué significa famous?', o:['famoso','famélico','familiar','fatal'], a:0}
     ]},
    {id:'falsos', icon:'🎭', title:'Falsos amigos', sub:'Parecen españolas, pero son trampas',
     body:[
      'Algunas palabras parecen españolas pero significan otra cosa. Apréndetelas como trampas.',
      'actually = en realidad (actualmente se dice right now o currently).',
      'career = carrera profesional, trayectoria (una carrera de correr es race). Por eso career-high es su máximo en toda su trayectoria.',
      'realize = darse cuenta. record = récord, pero en la NBA también es el balance: 12-2.'
     ],
     ex:[['actually','en realidad'],['right now','ahora mismo, actualmente'],['career','trayectoria'],['realize','darse cuenta'],['record (12-2)','balance de victorias y derrotas']],
     checks:[
      {q:'¿Qué significa actually?', o:['en realidad','actualmente','activamente','al final'], a:0},
      {q:'«Mara scored a career-high 18 points.» Career-high es…', o:['su máximo de toda su trayectoria','una carrera muy alta','correr mucho','su nota en la universidad'], a:0},
      {q:'«Curry realized he was hurt.» Realized significa…', o:['se dio cuenta','realizó','regaló','repitió'], a:0}
     ]},
    {id:'pasado', icon:'⏪', title:'El pasado de las crónicas', sub:'-ed y los verbos rebeldes',
     body:[
      'Las crónicas cuentan lo que pasó, así que casi todo va en pasado.',
      'Los regulares añaden -ed: score → scored, play → played, block → blocked, join → joined. Si ves -ed al final, quítalo y encontrarás el verbo.',
      'Los rebeldes de la NBA hay que aprenderlos: win → won, lose → lost, make → made, hit → hit, beat → beat, lead → led, get → got, become → became, take → took.'
     ],
     ex:[['win → won','ganar → ganó'],['lose → lost','perder → perdió'],['make → made','meter → metió'],['beat → beat','ganar a → ganó a'],['become → became','convertirse → se convirtió']],
     checks:[
      {q:'¿Cuál es el pasado de win?', o:['won','winned','wan','wins'], a:0},
      {q:'The Lakers ___ the Suns yesterday. (beat)', o:['beat','beated','bit','beaten'], a:0},
      {q:'Mara ___ 8 of his 10 shots. (make)', o:['made','maked','make','makes'], a:0}
     ]},
    {id:'phrasal', icon:'🧩', title:'Verbos con partícula', sub:'Verbo + palabrita = significado nuevo',
     body:[
      'Muchos verbos cambian de significado con una palabrita detrás: up, out, back, over, away.',
      'come back = volver, remontar · give up = rendirse · grow up = crecer · step up = dar un paso al frente · sit out = quedarse sin jugar · take over = tomar el control · pick up = recoger.',
      'Si conoces el verbo pero la frase no tiene sentido, mira la palabrita de detrás: es la que manda.'
     ],
     ex:[['come back','volver, remontar'],['give up','rendirse'],['grow up','crecer'],['step up','dar un paso al frente'],['take over','tomar el control'],['pick up','recoger']],
     checks:[
      {q:'«The Knicks never gave up.»', o:['Nunca se rindieron','Nunca dieron nada','Nunca subieron','Nunca se fueron'], a:0},
      {q:'«Can you pick me up at five?»', o:['¿Me recoges a las cinco?','¿Me levantas a las cinco?','¿Me eliges a las cinco?','¿Me llamas a las cinco?'], a:0},
      {q:'«Aldama came back after surgery.»', o:['Volvió tras la operación','Se fue tras la operación','Se cayó tras la operación','Vino detrás de la operación'], a:0}
     ]},
    {id:'conectores', icon:'🔗', title:'Conectores', sub:'Las bisagras de la frase',
     body:[
      'Los conectores te avisan de lo que viene. Si los entiendes, entiendes la historia aunque falten palabras.',
      'but y however: viene algo que choca. so: viene una consecuencia. because: viene la causa. although: algo sorprendente a pesar de otra cosa. while: dos cosas a la vez. after y since: tiempo.'
     ],
     ex:[['but','pero'],['so','así que'],['because','porque'],['although','aunque'],['however','sin embargo'],['while','mientras']],
     checks:[
      {q:'Edwards scored 47 points, ___ the Wolves lost.', o:['but','so','because','if'], a:0},
      {q:'It was raining, ___ we stayed home.', o:['so','but','although','because'], a:0},
      {q:'___ he is 38, Curry scored 41 points.', o:['Although','Because','So','But'], a:0}
     ]},
    {id:'stats', icon:'📊', title:'Habla de estadísticas', sub:'Las fórmulas que se repiten',
     body:[
      '18 points, 8 rebounds and 3 assists = 18 puntos, 8 rebotes y 3 asistencias.',
      'went 8-for-10 = metió 8 de 10 tiros · is averaging 30 points per game = promedia 30 puntos por partido.',
      'a career-high = su máximo de siempre · a season-high = su máximo de la temporada · off the bench = desde el banquillo.',
      'a 12-2 record = 12 victorias y 2 derrotas · 11 in a row = 11 seguidas.'
     ],
     ex:[['went 8-for-10','metió 8 de 10'],['is averaging','promedia'],['per game','por partido'],['season-high','su máximo de la temporada'],['double-double','doble-doble']],
     checks:[
      {q:'«Mara went 8-for-10.»', o:['Metió 8 de 10 tiros','Jugó 8 de 10 minutos','Ganó 8 de 10 partidos','Tiene 8 de 10 años'], a:0},
      {q:'«The Lakers have a 12-2 record.»', o:['12 victorias y 2 derrotas','12 puntos y 2 rebotes','12 récords','Ganaron 12 a 2'], a:0},
      {q:'«Jokić is averaging 23.7 points per game.»', o:['Promedia 23,7 puntos por partido','Ha metido 23,7 puntos en total','Perdió por 23,7 puntos','Juega 23,7 minutos'], a:0}
     ]},
    {id:'mente', icon:'🏃', title:'-ly = -mente', sub:'Adverbios fáciles… y sus trampas',
     body:[
      'Muchos adverbios terminan en -ly, como en español terminan en -mente: quickly = rápidamente, easily = fácilmente, finally = finalmente.',
      'Trampas: only = solo, early = temprano, friendly = simpático (no es un adverbio).'
     ],
     ex:[['quickly','rápidamente'],['easily','fácilmente'],['finally','por fin'],['only','solo'],['early','temprano']],
     checks:[
      {q:'«He scored easily.» Easily significa…', o:['fácilmente','fácil','difícilmente','a veces'], a:0},
      {q:'«I wake up early.» Early significa…', o:['temprano','casi','solo','tarde'], a:0},
      {q:'«He moves slowly.» Slowly significa…', o:['lentamente','pronto','solo','mucho'], a:0}
     ]},
    {id:'hablar', icon:'💬', title:'Frases para hablar', sub:'Seis frases y ya puedes charlar de la NBA',
     body:[
      'Para hablar no necesitas frases perfectas. Con unas pocas frases comodín puedes mantener una conversación.',
      'Did you see the game? · I think… because… · What about…? · No way! · I agree. · I don’t agree. · Can you say that again, please?'
     ],
     ex:[['Did you see the game?','¿Viste el partido?'],['I think he is the best.','Creo que es el mejor.'],['What about you?','¿Y tú?'],['No way!','¡No puede ser!'],['I agree.','Estoy de acuerdo.'],['Can you say that again, please?','¿Puedes repetirlo, por favor?']],
     checks:[
      {q:'Quieres que te repitan algo. ¿Qué dices?', o:['Can you say that again, please?','No way!','I agree.','What about you?'], a:0},
      {q:'Tu amigo dice «Luka is the best» y tú piensas lo mismo.', o:['I agree.','I don’t agree.','No way!','See you!'], a:0},
      {q:'Quieres preguntar cuántos puntos metió.', o:['How many points did he score?','How old is he?','What time is it?','Where is he from?'], a:0}
     ]}
  ],

  talk: {
    frames: [
      {id:'fav', q:'Who is your favorite player? Why?', es:'¿Quién es tu jugador favorito? ¿Por qué?',
       parts:['My favorite player is ', {s:'P'}, ' because he ', {s:'R'}, '.']},
      {id:'mvp', q:'Who will win the MVP this season?', es:'¿Quién ganará el MVP esta temporada?',
       parts:['I think ', {s:'P'}, ' will win the MVP because he is ', {s:'A'}, '.']},
      {id:'better', q:'Who is better?', es:'¿Quién es mejor? Elige a dos y da una razón.',
       parts:['I think ', {s:'P'}, ' is better than ', {s:'P2'}, ' because he ', {s:'R'}, '.']},
      {id:'game', q:'Tell me about a game.', es:'Cuéntame un partido que hayas visto.',
       parts:['Last night, ', {s:'P'}, ' scored ', {s:'N'}, ' points and his team ', {s:'W'}, '.']},
      {id:'title', q:'Which team will win the title?', es:'¿Qué equipo ganará el título?',
       parts:['I think the ', {s:'T'}, ' will win the title.']},
      {id:'agree', q:'Wemby is the best player in the world.', es:'Papá dice que Wemby es el mejor del mundo. ¿Qué le contestas?',
       parts:[{s:'AG'}, ', because ', {s:'P'}, ' ', {s:'R'}, '.']}
    ],
    slots: {
      R: ['scores a lot of points','is really tall','passes the ball very well','never gives up','is clutch','blocks a lot of shots','is from Spain','shoots amazing three-pointers'],
      A: ['on fire','really consistent','unstoppable','clutch','amazing'],
      N: ['10','20','30','40','50'],
      W: ['won','lost'],
      T: ['Lakers','Spurs','Thunder','Knicks','Celtics','Nuggets','Warriors','Timberwolves','76ers','Mavericks'],
      AG: ['I agree','I don’t agree']
    },
    dad: {
      intro:[
        'Cinco minutos, dos o tres veces por semana: en el coche, en la cena o viendo un resumen.',
        'Pregunta despacio y en inglés. Acepta respuestas cortas: «Luka. He is on fire» ya es una buena respuesta.',
        'Si se equivoca, no le corrijas con un «no»: repite su frase bien dicha, marcando la parte que cambia, y deja que la repita. Funciona mejor cuando él nota la diferencia.',
        'Si se atasca, dale la primera palabra o señala la frase modelo de abajo.'
      ],
      qs:[
        {q:'Who is your favorite player? Why?', a:'My favorite player is … because he …'},
        {q:'Did you see the game last night? Who won?', a:'Yes, I did. The … won. / No, I didn’t.'},
        {q:'How many points did Luka score?', a:'He scored … points.'},
        {q:'Who is taller, Mara or Aldama?', a:'Mara is taller than Aldama.'},
        {q:'Who will win the title this season? Why?', a:'I think the … will win, because …'},
        {q:'What did you read today?', a:'I read about … He …'},
        {q:'Wemby is better than Jokić. Do you agree?', a:'I agree. / I don’t agree, because …'},
        {q:'What is a triple-double?', a:'It’s when a player gets 10 or more points, rebounds and assists.'}
      ]
    },
    teams: ['Lakers','Spurs','Thunder','Knicks','Celtics','Nuggets','Warriors','Timberwolves','76ers','Mavericks']
  }
};
/*CONTENT-END*/
if (typeof module !== 'undefined') module.exports = CONTENT;
