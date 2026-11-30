/* =====================================================================
   Taikomoji matematika – bendras skriptas visiems puslapiams

   Turinys:
   1. UI    – visi mygtukų ir navigacijos užrašai (LT ir EN)
   2. KURSAS – kurso struktūra: temos, egzaminai, modeliai, puslapiai
   3. Antraštė, kelias (breadcrumbs), poraštė, kalbos perjungiklis
   4. Pagrindinio puslapio struktūra ir modelių kortelės
   5. Sprendimo pavyzdžiai su žingsniais
   6. Testo klausimai
   7. Sąvokų iššokantys langeliai
   8. Interaktyvus tiesės brėžinys
   9. Formulės (KaTeX)
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. UI UŽRAŠAI
     ------------------------------------------------------------------ */
  var UI = {
    lt: {
      courseShort: 'Taikomoji matematika',
      courseFull: 'Taikomoji matematika socialiniuose moksluose',
      credit: 'Parengta su Claude AI pagalba, remiantis dalyko „Taikomoji matematika socialiniuose moksluose“ medžiaga',
      home: 'Pradžia',
      skip: 'Pereiti prie turinio',
      langLabel: 'Kalba',
      breadcrumbs: 'Naršymo kelias',
      topicN: function (n) { return n + ' tema'; },
      soon: 'Ruošiama',
      exam: 'Egzaminas',
      midterm: 'Tarpinis egzaminas',
      final: 'Baigiamasis egzaminas',
      open: 'Atidaryti',
      chapterN: function (n) { return n + ' skyrius'; },
      nextChapter: 'Kitas skyrius',
      back: 'Atgal',
      backTo: function (t) { return 'Atgal: ' + t; },
      steps: 'Žingsniai',
      stepOf: function (i, n) { return 'Žingsniai: ' + i + ' iš ' + n; },
      nextStep: 'Kitas žingsnis',
      showAnswerStep: 'Rodyti atsakymą',
      showAll: 'Rodyti visus',
      restart: 'Iš naujo',
      question: function (n) { return n + ' klausimas'; },
      taskN: function (n) { return n + ' uždavinys'; },
      openQ: 'Skaičiavimo klausimas',
      mcQ: 'Pasirinkite atsakymą',
      minutes: function (m) { return '~' + m + ' min.'; },
      timeTitle: 'Rekomenduojamas sprendimo laikas',
      solveFirst: 'Pirmiausia išspręskite patys, tada pasitikrinkite.',
      showAnswer: 'Rodyti atsakymą',
      hideAnswer: 'Slėpti atsakymą',
      showSolution: 'Rodyti sprendimą',
      hideSolution: 'Slėpti sprendimą',
      answer: 'Atsakymas',
      solution: 'Sprendimas',
      explanation: 'Paaiškinimas',
      correct: 'Teisingai!',
      incorrect: 'Neteisingai. Teisingas atsakymas pažymėtas žaliai.',
      tryAgain: 'Bandyti dar kartą',
      draft: 'Juodraštis',
      tryIt: 'Pabandykite patys',
      tryItHint: 'Keiskite m ir b ir stebėkite, kaip keičiasi tiesė.',
      slopeUp: 'm > 0 – tiesė kyla',
      slopeDown: 'm < 0 – tiesė leidžiasi',
      slopeZero: 'm = 0 – tiesė horizontali',
      intercept: function (b) { return 'Tiesė kerta vertikalią ašį taške (0; ' + b + ')'; },
      derivHint: 'Mažinkite Δx ir stebėkite, kaip kirstinė artėja prie liestinės.',
      secant: 'kirstinė',
      tangent: 'liestinė',
      secSlope: 'Kirstinės nuolydis',
      tanSlope: 'Liestinės nuolydis',
      derivZero: 'Kai Δx = 0, taškas B sutampa su A ir kirstinės nėra. Kuo mažesnis Δx, tuo kirstinė arčiau liestinės.',
      derivAria: 'Funkcijos grafikas, kirstinė per taškus A ir B ir liestinė taške A',
      sdHint: 'Mygtukais įjunkite arba išjunkite funkcijos ir jos išvestinių grafikus, o slankikliu keiskite reklamos biudžetą x.',
      sdGroup: 'Rodomi grafikai',
      sdAria: 'Pajamų funkcijos R(x) ir jos pirmosios bei antrosios išvestinių grafikai',
      sdXAxis: 'reklamos biudžetas, tūkst. €',
      sdUnit: 'tūkst. €',
      sdNone: 'Įjunkite bent vieną grafiką.',
      sdUp: 'Ribinės pajamos didėja: kiekvienas kitas reklamai skirtas tūkstantis eurų duoda vis daugiau papildomų pajamų.',
      sdTop: 'Ribinės pajamos šiame taške didžiausios: iki jo jos didėja, o toliau pradeda mažėti.',
      sdDown: 'Ribinės pajamos mažėja: kiekvienas kitas reklamai skirtas tūkstantis eurų duoda vis mažiau papildomų pajamų.',
      sfFnGroup: 'Funkcija',
      sfDirGroup: 'Kintamasis, pagal kurį diferencijuojama',
      sfByX: 'Pagal x', sfByY: 'Pagal y',
      sfRotL: 'Pasukti brėžinį į kairę', sfRotR: 'Pasukti brėžinį į dešinę',
      sfHintSurface: 'Vilkite brėžinį arba spauskite rodykles, kad jį pasuktumėte. Slankikliais keiskite taško koordinates x ir y.',
      sfHintLevels: 'Slankikliu keiskite aukštį C. Plokštuma z = C kerta paviršių lygio linija. Dešinėje ta pati linija pavaizduota xy plokštumoje kartu su kitomis lygio linijomis.',
      sfHintSlice: 'Pasirinkite kintamąjį, pagal kurį diferencijuojama, ir slankikliais keiskite tašką. Kitas kintamasis laikomas pastoviu.',
      sfAria: 'Dviejų kintamųjų funkcijos paviršius',
      sfMapAria: 'Funkcijos lygio linijos xy plokštumoje',
      sfSurfNote1: 'Paviršiaus aukštis virš taško ', sfSurfNote2: ' lygus funkcijos reikšmei ',
      sfLvSq: 'Lygio linija – apskritimas, kurio centras yra koordinačių pradžioje, o spindulys lygus ',
      sfLvLin: 'Lygio linija – tiesė ', sfLvLin2: '. Visų lygio linijų nuolydis lygus −2, todėl jos lygiagrečios.',
      sfLvXy: 'Lygio linija – kreivė ', sfLvXy2: ': visuose jos taškuose ',
      sfCutA: 'Plokštuma ',
      sfCutB1: ' kerta paviršių kreive – kintamojo ', sfCutB2: ' funkcijos grafiku. Jos liestinės nuolydis taške ',
      sfCutC: ' lygus dalinei išvestinei ',
      mrsHint: 'Slankikliu keiskite krepšelio A padėtį abejingumo kreivėje U = xy = 36. Brūkšninė linija – liestinė taške A. Laiptelis rodo, kiek antrosios prekės reikia atsisakyti už vieną papildomą pirmosios prekės vienetą.',
      mrsAria: 'Naudingumo funkcijos U = xy abejingumo kreivės ir ribinė pakeitimo norma',
      mrsCurve: 'abejingumo kreivės', mrsTan: 'liestinė taške A', mrsStep: 'pakeitimas pagal MRS',
      mrsNote1: 'Turėdamas krepšelį ', mrsNote2: ', vartotojas už vieną papildomą pirmosios prekės vienetą pasirengęs atsisakyti apytiksliai ',
      mrsUnit1: 'antrosios prekės vieneto', mrsUnitN: 'antrosios prekės vienetų',
      mrsNote3: ', kad naudingumas nepasikeistų. Judant pačia kreive iki krepšelio B, antrosios prekės kiekis pasikeičia ',
      mrsNote4: ' – MRS yra apytikslis šio pokyčio įvertinimas.',
      mrtsHint: 'Slankikliu keiskite išteklių derinio A padėtį izokvantėje Q = xy = 36. Brūkšninė linija – liestinė taške A. Laiptelis rodo, kiek antrojo ištekliaus gali pakeisti vienas papildomas pirmojo ištekliaus vienetas.',
      mrtsAria: 'Gamybos funkcijos Q = xy izokvantės ir ribinė techninio pakeitimo norma',
      mrtsCurve: 'izokvantės', mrtsStep: 'pakeitimas pagal MRTS',
      mrtsUnitDec: 'antrojo ištekliaus vieneto', mrtsUnitOne: 'antrojo ištekliaus vienetą', mrtsUnitFew: 'antrojo ištekliaus vienetus', mrtsUnitMany: 'antrojo ištekliaus vienetų',
      mrtsNote1: 'Naudojant išteklių kiekius ', mrtsNote2: ', vienas papildomas pirmojo ištekliaus vienetas gali pakeisti apytiksliai ',
      mrtsNote3: ', nekeičiant gamybos apimties. Judant pačia izokvante iki taško B, antrojo ištekliaus kiekis pasikeičia ',
      mrtsNote4: ' – MRTS yra apytikslis šio pokyčio įvertinimas.',
      sfHintCobb: 'Slankikliais keiskite laipsnių rodiklius α ir β. Kairėje – Kobo-Daglaso funkcijos (A = 10) paviršius su lygio linijomis, dešinėje – tos pačios lygio linijos xy plokštumoje. Vilkite brėžinį arba spauskite rodykles, kad jį pasuktumėte.',
      sfHintCrit: 'Pasirinkite funkciją ir slankikliais keiskite tašką (x₀; y₀). Per tašką nubrėžtos dvi pjūvio kreivės (x ir y kryptimis) ir jų liestinės. Vilkite brėžinį arba spauskite rodykles, kad jį pasuktumėte.',
      sfCritLx: 'pjūvis y = y₀ ir jo liestinė', sfCritLy: 'pjūvis x = x₀ ir jo liestinė',
      sfCritNo: 'Bent viena dalinė išvestinė nelygi 0, todėl bent viena liestinė nėra horizontali. Šis taškas nėra kritinis, ekstremumo jame nėra. Perkelkite tašką į (0; 0).',
      sfCritYes: 'Abi dalinės išvestinės lygios 0, abi liestinės horizontalios – tai kritinis taškas K. Antros eilės dalinių išvestinių reikšmės jame: ',
      sfCritMax: '. D > 0 ir A < 0, todėl tai vietinio maksimumo taškas.',
      sfCritMin: '. D > 0 ir A > 0, todėl tai vietinio minimumo taškas.',
      sfCritSad: '. D < 0, todėl tai balno taškas: x kryptimi funkcija čia turi minimumą, o y kryptimi – maksimumą.',
      lgHint: 'Slankikliu keiskite taško P padėtį apribojimo tiesėje x + 2y = 10. Blankios linijos – funkcijos f = x² + y² lygio linijos (apskritimai), paryškinta – lygio linija, einanti per tašką P.',
      lgAria: 'Funkcijos f = x² + y² lygio linijos ir apribojimo tiesė x + 2y = 10',
      lgLine: 'apribojimas x + 2y = 10', lgLevels: 'lygio linijos', lgCur: 'lygio linija per tašką P',
      lgNoteMin: 'Taške (2; 4) lygio linija f = 20 liečia apribojimo tiesę. Kituose tiesės taškuose f > 20, todėl 20 yra mažiausia funkcijos reikšmė, kai x + 2y = 10.',
      lgNote1: 'Lygio linija f = ', lgNote2: ' kerta apribojimo tiesę dviejuose taškuose. Judant tiese link taško (2; 4), funkcijos reikšmė mažėja.',
      icHintFam: 'Slankikliu C pasirinkite vieną funkcijos f(x) = 2x pirmykštę, o slankikliu x₀ – vietą, kurioje nubrėžtos visų kreivių liestinės.',
      icHintPt: 'Keiskite konstantą C ir raskite integralinę kreivę, einančią per tašką P(1; 3).',
      icAria: 'Funkcijos f(x) = 2x pirmykščių funkcijų y = x² + C grafikai – integralinės kreivės',
      icCur: 'pasirinkta kreivė y = x² + C', icOth: 'kitos šeimos kreivės', icTan: 'liestinės ties x₀', icPt: 'taškas P(1; 3)',
      icNoteFam: 'Ties ta pačia x₀ reikšme visų kreivių liestinės lygiagrečios – jų nuolydis lygus f(x₀) = 2x₀. Keičiant C, kreivė tik pasislenka vertikaliai.',
      icNoteYes: 'Kreivė eina per tašką P(1; 3): kai x = 1, y = 1² + 2 = 3. Funkcija F(x) = x² + 2 yra atskiroji funkcija.',
      icNoteNo1: 'Kai x = 1, šios kreivės y reikšmė lygi ', icNoteNo2: ', o ne 3, todėl kreivė per tašką P neina.',
      rsHint: 'Slankikliu n keiskite stačiakampių skaičių, o mygtukais pasirinkite, kuriame kiekvieno intervalo taške imamas stačiakampio aukštis.',
      rsAria: 'Funkcijos f(x) = 0,3x² + 1 grafikas intervale [0; 5] ir stačiakampiai, kurių plotų suma yra Rymano suma',
      rsGroup: 'Taškas, kuriame imamas stačiakampio aukštis',
      rsLeft: 'Kairysis galas', rsMid: 'Vidurio taškas', rsRight: 'Dešinysis galas',
      rsCur: 'kreivė y = 0,3x² + 1', rsRect: 'Rymano sumos stačiakampiai',
      rsNoteL: 'Funkcija didėja, todėl, imant kairiuosius intervalų galus, stačiakampiai yra po kreive ir jų plotų suma mažesnė už tikslų plotą.',
      rsNoteR: 'Funkcija didėja, todėl, imant dešiniuosius intervalų galus, stačiakampiai išsikiša virš kreivės ir jų plotų suma didesnė už tikslų plotą.',
      rsNoteM: 'Imant intervalų vidurio taškus, išsikišusios ir trūkstamos stačiakampių dalys beveik kompensuoja viena kitą, todėl suma artima tiksliam plotui jau esant nedideliam n.',
      rsNoteN: ' Didinant n, Rymano suma artėja prie tikslaus ploto 17,5.',
      gnHint: 'Slankikliu keiskite Lorenco kreivės L(x) = xᵏ laipsnio rodiklį k. Kuo toliau kreivė nuo absoliučios lygybės tiesės, tuo didesnis plotas A ir Gini indeksas.',
      gnAria: 'Lorenco kreivė, absoliučios lygybės tiesė y = x ir plotai A bei B',
      gnLine: 'absoliučios lygybės tiesė y = x', gnCurve: 'Lorenco kreivė y = L(x)',
      gnHalf: 'Mažiausias pajamas gaunanti pusė gyventojų gauna {p} proc. visų pajamų.',
      gnLevel: 'Pagal skalę pajamų nelygybė yra {l}.',
      gnL1: 'maža', gnL2: 'vidutinė', gnL3: 'didelė', gnL4: 'itin didelė',
      sfCdLess: 'Abu išteklių kiekius padidinus ta pačia proporcija, gamybos apimtis padidėja mažesne proporcija. Todėl lygio linijos, atitinkančios vienodu dydžiu didėjančią gamybos apimtį, tolsta viena nuo kitos.',
      sfCdEq: 'Abu išteklių kiekius padidinus ta pačia proporcija, gamybos apimtis padidėja ta pačia proporcija. Todėl lygio linijos, atitinkančios vienodu dydžiu didėjančią gamybos apimtį, išsidėsčiusios vienodais atstumais.',
      sfCdMore: 'Abu išteklių kiekius padidinus ta pačia proporcija, gamybos apimtis padidėja didesne proporcija. Todėl lygio linijos, atitinkančios vienodu dydžiu didėjančią gamybos apimtį, artėja viena prie kitos.',
      signAria: 'Išvestinės ženklų schema',
      incr: 'didėja', decr: 'mažėja',
      concUp: 'įgaubta', concDown: 'išgaubta',
      decimal: ',',
      // Grafikų užrašai
      unitEur: 'Eur',
      unitQty: 'vnt.',
      unitYears: 'metai',
      demand: 'Paklausa (D)',
      supply: 'Pasiūla (S)',
      eqPoint: 'Pusiausvyros taškas (E)',
      marketChart: 'Paklausos ir pasiūlos tiesės ir pusiausvyros taškas E',
      revenue: 'Pajamos (R)',
      cost: 'Bendrosios sąnaudos (TC)',
      bePoint: 'Lūžio taškas',
      beLetter: 'L',
      lossZone: 'Nuostolis',
      profitZone: 'Pelnas',
      beChart: 'Pajamų ir bendrųjų sąnaudų tiesės ir lūžio taškas',
      meansChart: 'Gamybos būdų bendrųjų sąnaudų tiesės',
      lowestCost: 'Mažiausios sąnaudos',
      crossPoint: 'Susikirtimo taškas',
      cheapest: 'pigiausias',
      inOther: '(anglų k.)'
    },
    en: {
      courseShort: 'Applied Mathematics',
      courseFull: 'Applied Mathematics for Social Sciences',
      credit: 'Prepared with the help of Claude AI, based on the materials of the course “Applied Mathematics for Social Sciences”',
      home: 'Home',
      skip: 'Skip to content',
      langLabel: 'Language',
      breadcrumbs: 'Breadcrumbs',
      topicN: function (n) { return 'Topic ' + n; },
      soon: 'Coming soon',
      exam: 'Exam',
      midterm: 'Midterm exam',
      final: 'Final exam',
      open: 'Open',
      chapterN: function (n) { return 'Section ' + n; },
      nextChapter: 'Next section',
      back: 'Back',
      backTo: function (t) { return 'Back: ' + t; },
      steps: 'Steps',
      stepOf: function (i, n) { return 'Steps: ' + i + ' of ' + n; },
      nextStep: 'Next step',
      showAnswerStep: 'Show answer',
      showAll: 'Show all',
      restart: 'Start over',
      question: function (n) { return 'Question ' + n; },
      taskN: function (n) { return 'Problem ' + n; },
      openQ: 'Calculation question',
      mcQ: 'Choose an answer',
      minutes: function (m) { return '~' + m + ' min'; },
      timeTitle: 'Suggested time',
      solveFirst: 'Solve it yourself first, then check.',
      showAnswer: 'Show answer',
      hideAnswer: 'Hide answer',
      showSolution: 'Show solution',
      hideSolution: 'Hide solution',
      answer: 'Answer',
      solution: 'Solution',
      explanation: 'Explanation',
      correct: 'Correct!',
      incorrect: 'Incorrect. The correct answer is marked in green.',
      tryAgain: 'Try again',
      draft: 'Draft',
      tryIt: 'Try it yourself',
      tryItHint: 'Change m and b and watch how the line changes.',
      slopeUp: 'm > 0 – the line rises',
      slopeDown: 'm < 0 – the line falls',
      slopeZero: 'm = 0 – the line is horizontal',
      intercept: function (b) { return 'The line crosses the vertical axis at (0; ' + b + ')'; },
      derivHint: 'Make Δx smaller and watch the secant line approach the tangent line.',
      secant: 'secant line',
      tangent: 'tangent line',
      secSlope: 'Slope of the secant line',
      tanSlope: 'Slope of the tangent line',
      derivZero: 'When Δx = 0, point B coincides with A and there is no secant line. The smaller Δx is, the closer the secant line is to the tangent line.',
      derivAria: 'Graph of the function, the secant line through points A and B and the tangent line at A',
      sdHint: 'Use the buttons to show or hide the graphs of the function and its derivatives, and move the slider to change the advertising budget x.',
      sdGroup: 'Graphs shown',
      sdAria: 'Graphs of the revenue function R(x) and its first and second derivatives',
      sdXAxis: 'advertising budget, thousand €',
      sdUnit: 'thousand €',
      sdNone: 'Turn on at least one graph.',
      sdUp: 'Marginal revenue is increasing: each additional thousand euros spent on advertising brings more additional revenue than the one before.',
      sdTop: 'Marginal revenue is at its highest here: it increases up to this point and starts to decrease after it.',
      sdDown: 'Marginal revenue is decreasing: each additional thousand euros spent on advertising brings less additional revenue than the one before.',
      sfFnGroup: 'Function',
      sfDirGroup: 'Variable of differentiation',
      sfByX: 'With respect to x', sfByY: 'With respect to y',
      sfRotL: 'Rotate the graph to the left', sfRotR: 'Rotate the graph to the right',
      sfHintSurface: 'Drag the graph or use the arrows to rotate it. Move the sliders to change the coordinates x and y of the point.',
      sfHintLevels: 'Move the slider to change the height C. The plane z = C cuts the surface along a level curve. On the right the same curve is drawn in the xy-plane together with other level curves.',
      sfHintSlice: 'Choose the variable of differentiation and move the sliders to change the point. The other variable is held constant.',
      sfAria: 'The surface of a function of two variables',
      sfMapAria: 'Level curves of the function in the xy-plane',
      sfSurfNote1: 'The height of the surface above the point ', sfSurfNote2: ' equals the value of the function ',
      sfLvSq: 'The level curve is a circle centred at the origin with radius ',
      sfLvLin: 'The level curve is the line ', sfLvLin2: '. All level curves have slope −2, so they are parallel.',
      sfLvXy: 'The level curve is the curve ', sfLvXy2: ': at each of its points ',
      sfCutA: 'The plane ',
      sfCutB1: ' cuts the surface along a curve – the graph of a function of ', sfCutB2: ' alone. The slope of its tangent line at ',
      sfCutC: ' equals the partial derivative ',
      mrsHint: 'Move the slider to change the position of bundle A on the indifference curve U = xy = 36. The dashed line is the tangent line at A. The step shows how much of the second good must be given up for one more unit of the first good.',
      mrsAria: 'Indifference curves of the utility function U = xy and the marginal rate of substitution',
      mrsCurve: 'indifference curves', mrsTan: 'tangent line at A', mrsStep: 'substitution by MRS',
      mrsNote1: 'With the bundle ', mrsNote2: ', the consumer is willing to give up approximately ',
      mrsUnit1: 'units of the second good', mrsUnitN: 'units of the second good',
      mrsNote3: ' for one more unit of the first good, keeping utility unchanged. Moving along the curve itself to bundle B, the amount of the second good changes by ',
      mrsNote4: ' – the MRS is an approximation of this change.',
      mrtsHint: 'Move the slider to change the position of input combination A on the isoquant Q = xy = 36. The dashed line is the tangent line at A. The step shows how much of the second input one more unit of the first input can replace.',
      mrtsAria: 'Isoquants of the production function Q = xy and the marginal rate of technical substitution',
      mrtsCurve: 'isoquants', mrtsStep: 'substitution by MRTS',
      mrtsUnitDec: 'units of the second input', mrtsUnitOne: 'unit of the second input', mrtsUnitFew: 'units of the second input', mrtsUnitMany: 'units of the second input',
      mrtsNote1: 'With the input quantities ', mrtsNote2: ', one more unit of the first input can replace approximately ',
      mrtsNote3: ' without changing output. Moving along the isoquant itself to point B, the amount of the second input changes by ',
      mrtsNote4: ' – the MRTS is an approximation of this change.',
      sfHintCobb: 'Move the sliders to change the exponents α and β. On the left is the surface of the Cobb-Douglas function (A = 10) with its level curves; on the right are the same level curves in the xy-plane. Drag the graph or use the arrows to rotate it.',
      sfHintCrit: 'Choose a function and move the sliders to change the point (x₀; y₀). Two cross-section curves are drawn through the point (in the x and y directions) together with their tangent lines. Drag the graph or use the arrows to rotate it.',
      sfCritLx: 'cross-section y = y₀ and its tangent line', sfCritLy: 'cross-section x = x₀ and its tangent line',
      sfCritNo: 'At least one partial derivative is not 0, so at least one tangent line is not horizontal. This is not a critical point, and there is no extremum here. Move the point to (0; 0).',
      sfCritYes: 'Both partial derivatives are 0 and both tangent lines are horizontal – this is a critical point K. The values of the second order partial derivatives at K: ',
      sfCritMax: '. D > 0 and A < 0, so this is a relative maximum point.',
      sfCritMin: '. D > 0 and A > 0, so this is a relative minimum point.',
      sfCritSad: '. D < 0, so this is a saddle point: in the x direction the function has a minimum here, and in the y direction a maximum.',
      lgHint: 'Move the slider to change the position of point P on the constraint line x + 2y = 10. The faint curves are level curves of f = x² + y² (circles); the highlighted one passes through P.',
      lgAria: 'Level curves of f = x² + y² and the constraint line x + 2y = 10',
      lgLine: 'constraint x + 2y = 10', lgLevels: 'level curves', lgCur: 'level curve through P',
      lgNoteMin: 'At (2; 4) the level curve f = 20 touches the constraint line. At all other points of the line f > 20, so 20 is the smallest value of the function when x + 2y = 10.',
      lgNote1: 'The level curve f = ', lgNote2: ' crosses the constraint line at two points. Moving along the line towards (2; 4), the value of the function decreases.',
      icHintFam: 'Use the slider C to choose one antiderivative of f(x) = 2x, and the slider x₀ to choose where the tangent lines of all the curves are drawn.',
      icHintPt: 'Change the constant C and find the integral curve that passes through P(1; 3).',
      icAria: 'Graphs of the antiderivatives y = x² + C of f(x) = 2x – integral curves',
      icCur: 'chosen curve y = x² + C', icOth: 'other curves of the family', icTan: 'tangent lines at x₀', icPt: 'point P(1; 3)',
      icNoteFam: 'At the same value x₀ the tangent lines of all the curves are parallel – their slope is f(x₀) = 2x₀. Changing C only shifts the curve vertically.',
      icNoteYes: 'The curve passes through P(1; 3): at x = 1, y = 1² + 2 = 3. The function F(x) = x² + 2 is the particular antiderivative.',
      icNoteNo1: 'At x = 1 the value of y on this curve is ', icNoteNo2: ', not 3, so the curve does not pass through P.',
      rsHint: 'Use the slider n to change the number of rectangles, and the buttons to choose the point of each subinterval that gives the height of the rectangle.',
      rsAria: 'Graph of f(x) = 0.3x² + 1 on [0, 5] and the rectangles whose areas add up to the Riemann sum',
      rsGroup: 'Point that gives the height of a rectangle',
      rsLeft: 'Left endpoint', rsMid: 'Midpoint', rsRight: 'Right endpoint',
      rsCur: 'curve y = 0.3x² + 1', rsRect: 'rectangles of the Riemann sum',
      rsNoteL: 'The function is increasing, so with the left endpoints the rectangles lie below the curve, and the sum of their areas is smaller than the exact area.',
      rsNoteR: 'The function is increasing, so with the right endpoints the rectangles stick out above the curve, and the sum of their areas is larger than the exact area.',
      rsNoteM: 'With the midpoints, the parts of the rectangles that stick out and the missing parts almost cancel each other, so the sum is close to the exact area already for a small n.',
      rsNoteN: ' As n increases, the Riemann sum approaches the exact area 17.5.',
      gnHint: 'Use the slider to change the exponent k of the Lorenz curve L(x) = xᵏ. The farther the curve is from the line of perfect equality, the larger the area A and the Gini index.',
      gnAria: 'The Lorenz curve, the line of perfect equality y = x and the areas A and B',
      gnLine: 'line of perfect equality y = x', gnCurve: 'Lorenz curve y = L(x)',
      gnHalf: 'The poorest half of the population receives {p}% of the total income.',
      gnLevel: 'On the scale, income inequality is {l}.',
      gnL1: 'low', gnL2: 'moderate', gnL3: 'high', gnL4: 'extreme',
      sfCdLess: 'When both inputs are increased in the same proportion, output increases in a smaller proportion. Hence the level curves for equally spaced output levels move further apart.',
      sfCdEq: 'When both inputs are increased in the same proportion, output increases in the same proportion. Hence the level curves for equally spaced output levels are evenly spaced.',
      sfCdMore: 'When both inputs are increased in the same proportion, output increases in a greater proportion. Hence the level curves for equally spaced output levels get closer together.',
      signAria: 'Sign chart of the derivative',
      incr: 'increasing', decr: 'decreasing',
      concUp: 'convex', concDown: 'concave',
      decimal: '.',
      // Chart labels
      unitEur: 'EUR',
      unitQty: 'units',
      unitYears: 'years',
      demand: 'Demand (D)',
      supply: 'Supply (S)',
      eqPoint: 'Equilibrium point (E)',
      marketChart: 'Demand and supply lines and the equilibrium point E',
      revenue: 'Revenue (R)',
      cost: 'Total cost (TC)',
      bePoint: 'Break-even point',
      beLetter: 'B',
      lossZone: 'Loss',
      profitZone: 'Profit',
      beChart: 'Revenue and total cost lines and the break-even point',
      meansChart: 'Total cost lines of the production methods',
      lowestCost: 'Lowest cost',
      crossPoint: 'Intersection point',
      cheapest: 'cheapest',
      inOther: '(in Lithuanian)'
    }
  };

  /* ------------------------------------------------------------------
     2. KURSO STRUKTŪRA
     Norėdami aktyvuoti temą: status: 'active' ir nurodykite href.
     Angliški pavadinimai (en) bus papildyti kuriant anglišką versiją.
     ------------------------------------------------------------------ */
  var COURSE = [
    { id: 't1', num: 1, status: 'active', href: { lt: 'tema-1.html', en: 'tema-1.html' },
      title: { lt: 'Tiesinės funkcijos ir modeliai', en: 'Linear Functions and Models' } },
    { id: 't2', num: 2, status: 'active', href: { lt: 'tema-2.html', en: 'tema-2.html' },
      title: { lt: 'Matricos', en: 'Matrices' } },
    { id: 't3', num: 3, status: 'active', href: { lt: 'tema-3.html', en: 'tema-3.html' },
      title: { lt: 'Tiesinių lygčių sistemos', en: 'Systems of Linear Equations' } },
    { id: 't4', num: 4, status: 'active', href: { lt: 'tema-4.html', en: 'tema-4.html' },
      title: { lt: 'Tiesinis programavimas: geometriniai metodai', en: 'Linear Programming: The Graphical Method' } },
    { id: 't5', num: 5, status: 'active', href: { lt: 'tema-5.html', en: 'tema-5.html' },
      title: { lt: 'Tiesinis programavimas: simpleksų metodas', en: 'Linear Programming: The Simplex Method' } },
    { id: 'midterm', type: 'exam', href: { lt: 'tarpinis-egzaminas.html', en: 'tarpinis-egzaminas.html' },
      title: { lt: 'Tarpinis egzaminas', en: 'Midterm exam' } },
    { id: 't6', num: 6, status: 'active', href: { lt: 'tema-6.html', en: 'tema-6.html' },
      title: { lt: 'Pirmos eilės išvestinės', en: 'The First Order Derivative' } },
    { id: 't7', num: 7, status: 'active', href: { lt: 'tema-7.html', en: 'tema-7.html' },
      title: { lt: 'Aukštesnės eilės išvestinės', en: 'The Higher Order Derivative' } },
    { id: 't8', num: 8, status: 'active', href: { lt: 'tema-8.html', en: 'tema-8.html' },
      title: { lt: 'Kelių kintamųjų funkcijos ir dalinės išvestinės', en: 'Functions of Several Variables and Partial Derivatives' } },
    { id: 't9', num: 9, status: 'active', href: { lt: 'tema-9.html', en: 'tema-9.html' }, title: { lt: 'Kelių kintamųjų funkcijų ekstremumai', en: 'Extrema of Functions of Several Variables, the Lagrange Problem' } },
    { id: 't10', num: 10, status: 'active', href: { lt: 'tema-10.html', en: 'tema-10.html' }, title: { lt: 'Neapibrėžtinis integralas', en: 'Indefinite Integral' } },
    { id: 't11', num: 11, status: 'active', href: { lt: 'tema-11.html', en: 'tema-11.html' }, title: { lt: 'Apibrėžtinis integralas', en: 'Definite Integral' } },
    { id: 'final', type: 'exam', href: { lt: 'baigiamasis-egzaminas.html', en: 'baigiamasis-egzaminas.html' },
      title: { lt: 'Baigiamasis egzaminas', en: 'Final exam' } }
  ];

  /* Kiekvienos temos taikymų skyriai (kortelės temos puslapio skiltyje „Taikymai“). */
  var MODELS = {
    t1: [
      { id: 'dep', status: 'active', href: { lt: 'tema-1-nusidevejimas.html', en: 'tema-1-nusidevejimas.html' },
        title: { lt: 'Tiesinis nusidėvėjimas', en: 'Linear Depreciation' },
        desc: { lt: 'Per kiekvieną laikotarpį turto vertė sumažėja tokia pačia suma.', en: 'The asset loses the same amount of value in every period.' } },
      { id: 'eq', status: 'active', href: { lt: 'tema-1-rinkos-pusiausvyra.html', en: 'tema-1-rinkos-pusiausvyra.html' },
        title: { lt: 'Rinkos pusiausvyra', en: 'Market Equilibrium' },
        desc: { lt: 'Paklausa ir pasiūla: pusiausvyros kaina ir kiekis, kai \\(D = S\\).', en: 'Demand and supply: the equilibrium price and quantity, where \\(D = S\\).' } },
      { id: 'be', status: 'active', href: { lt: 'tema-1-pajamos-sanaudos-pelnas.html', en: 'tema-1-pajamos-sanaudos-pelnas.html' },
        title: { lt: 'Pajamos, sąnaudos, pelnas ir lūžio taškas', en: 'Cost, Revenue, Profit, and Break-Even Point' },
        desc: { lt: 'Lūžio taškas – gamybos kiekis, su kuriuo pajamos prilygsta sąnaudoms.', en: 'The break-even point: the level of production at which the firm neither makes a profit nor sustains a loss.' } },
      { id: 'means', status: 'active', href: { lt: 'tema-1-gamybos-priemoniu-pasirinkimas.html', en: 'tema-1-gamybos-priemoniu-pasirinkimas.html' },
        title: { lt: 'Gamybos priemonių pasirinkimas', en: 'Choice of the Means of Production' },
        desc: { lt: 'Kaip gamybos būdo pasirinkimas priklauso nuo planuojamos paklausos.', en: 'How the choice of production method depends on the projected demand.' } }
    ]
    ,
    t2: [
      { id: 'm21', status: 'active', href: { lt: 'tema-2-pagrindiniai-veiksmai.html', en: 'tema-2-pagrindiniai-veiksmai.html' },
        title: { lt: 'Pagrindinių matricų veiksmų taikymai', en: 'Basic Matrix Operations' },
        desc: { lt: 'Sudėtis, atimtis ir daugyba iš skaliaro ekonominėse ir vadybinėse situacijose.', en: 'Addition, subtraction and scalar multiplication in economic and managerial situations.' } },
      { id: 'm22', status: 'active', href: { lt: 'tema-2-sudetingesni-veiksmai.html', en: 'tema-2-sudetingesni-veiksmai.html' },
        title: { lt: 'Sudėtingesni matricų veiksmų taikymai', en: 'Advanced Matrix Applications' },
        desc: { lt: 'Matricų daugyba ir transponavimas ekonominėse ir vadybinėse situacijose.', en: 'Matrix multiplication and the transpose in economic and managerial situations.' } },
      { id: 'm23', status: 'active', href: { lt: 'tema-2-rinkos-dalies-prognozavimas.html', en: 'tema-2-rinkos-dalies-prognozavimas.html' },
        title: { lt: 'Rinkos dalies prognozavimas', en: 'Market Share Prediction Using Markov Chains' },
        desc: { lt: 'Markovo grandinės: rinkos dalys po vieno ar kelių periodų.', en: 'Markov chains: market shares after one or several periods.' } }
    ],
    t3: [
      { id: 'm31', status: 'active', href: { lt: 'tema-3-planavimas-vienintelis.html', en: 'tema-3-planavimas-vienintelis.html' },
        title: { lt: 'Racionalusis planavimas (vienintelis sprendinys)', en: 'Rational Planning (Unique Solution)' },
        desc: { lt: 'Gamybos, pirkimų ar investicijų planas, kai sistema turi vienintelį sprendinį.', en: 'A production, purchase or investment plan when the system has a unique solution.' } },
      { id: 'm32', status: 'active', href: { lt: 'tema-3-planavimas-daug.html', en: 'tema-3-planavimas-daug.html' },
        title: { lt: 'Racionalusis planavimas (daug sprendinių)', en: 'Rational Planning (Infinitely Many Solutions)' },
        desc: { lt: 'Kai sprendinių be galo daug: parametras ir galimi planai.', en: 'When there are infinitely many solutions: the parameter and the possible plans.' } },
      { id: 'm33', status: 'active', href: { lt: 'tema-3-stabiliosios-rinkos-dalys.html', en: 'tema-3-stabiliosios-rinkos-dalys.html' },
        title: { lt: 'Stabiliosios rinkos dalys', en: 'Long-Run Market Shares' },
        desc: { lt: 'Rinkos dalys, kurios ilguoju laikotarpiu nebekinta: \\(P\\cdot X = X\\).', en: 'Market shares that no longer change in the long run: \\(P\\cdot X = X\\).' } }
    ],
    t4: [
      { id: 'm41', status: 'active', href: { lt: 'tema-4-nelygybiu-sistemos.html', en: 'tema-4-nelygybiu-sistemos.html' },
        title: { lt: 'Tiesinių nelygybių sistemos', en: 'Systems of Linear Inequalities' },
        desc: { lt: 'Pusplokštumės, leistinųjų sprendinių aibė ir jos viršūnės.', en: 'Half-planes, the feasible set and its vertices.' } },
      { id: 'm42', status: 'active', href: { lt: 'tema-4-maksimizavimas.html', en: 'tema-4-maksimizavimas.html' },
        title: { lt: 'Standartiniai maksimizavimo uždaviniai', en: 'Standard Maximization Problems' },
        desc: { lt: 'Didžiausias pelnas ar pajamos, kai ištekliai riboti: apribojimai \\(\\leq\\).', en: 'The largest profit or revenue when resources are limited: constraints \\(\\leq\\).' } },
      { id: 'm43', status: 'active', href: { lt: 'tema-4-minimizavimas.html', en: 'tema-4-minimizavimas.html' },
        title: { lt: 'Standartiniai minimizavimo uždaviniai', en: 'Standard Minimization Problems' },
        desc: { lt: 'Mažiausios sąnaudos, kai reikalavimai turi būti įvykdyti: apribojimai \\(\\geq\\).', en: 'The smallest cost when the requirements have to be met: constraints \\(\\geq\\).' } },
      { id: 'm44', status: 'active', href: { lt: 'tema-4-nestandartiniai.html', en: 'tema-4-nestandartiniai.html' },
        title: { lt: 'Nestandartiniai uždaviniai', en: 'Non-standard Problems' },
        desc: { lt: 'Visumos dalys, mišiniai, pristatymo planai ir maišyti apribojimų ženklai.', en: 'Shares of a total, mixtures, delivery plans and mixed constraint signs.' } }
    ],
    t5: [
      { id: 'm51', status: 'active', href: { lt: 'tema-5-maksimizavimas.html', en: 'tema-5-maksimizavimas.html' },
        title: { lt: 'Standartiniai maksimizavimo uždaviniai', en: 'Standard Maximization Problems' },
        desc: { lt: 'Gamybos planas su bet kokiu kintamųjų skaičiumi: optimalus planas, likę ištekliai ir šešėlinės kainos.', en: 'A production plan with any number of variables: the optimal plan, the unused resources and the shadow prices.' } },
      { id: 'm52', status: 'active', href: { lt: 'tema-5-minimizavimas.html', en: 'tema-5-minimizavimas.html' },
        title: { lt: 'Standartiniai minimizavimo uždaviniai', en: 'Standard Minimization Problems' },
        desc: { lt: 'Dualusis uždavinys: mažiausios išlaidos ir reikalavimų viršijimas.', en: 'The dual problem: the minimum cost and the requirements that are exceeded.' } }
    ],
    t6: [
      { id: 'm6a', status: 'active', href: { lt: 'tema-6-daugiklio-sumos-taisykles.html', en: 'tema-6-daugiklio-sumos-taisykles.html' },
        title: { lt: 'Pastovaus daugiklio, sumos ir skirtumo išvestinių taisyklės', en: 'The Constant Multiple, Sum and Difference Rules' },
        desc: { lt: 'Daugianariai ir elementariųjų funkcijų sumos: kiekvienas narys diferencijuojamas atskirai.', en: 'Polynomials and sums of elementary functions: each term is differentiated separately.' } },
      { id: 'm6b', status: 'active', href: { lt: 'tema-6-sandaugos-dalmens-taisykles.html', en: 'tema-6-sandaugos-dalmens-taisykles.html' },
        title: { lt: 'Sandaugos ir dalmens išvestinių taisyklės', en: 'The Product and Quotient Rules' },
        desc: { lt: 'Dviejų funkcijų sandauga ir dalmuo: kaip nustatyti abi funkcijas ir taikyti formulę.', en: 'The product and the quotient of two functions: how to identify both functions and apply the formula.' } },
      { id: 'm6c', status: 'active', href: { lt: 'tema-6-sudetines-funkcijos-taisykle.html', en: 'tema-6-sudetines-funkcijos-taisykle.html' },
        title: { lt: 'Sudėtinės funkcijos išvestinės taisyklė', en: 'The Chain Rule' },
        desc: { lt: 'Laipsnis, šaknis, rodiklinė, logaritminė ir trigonometrinės funkcijos, kurių argumentas – kitas reiškinys.', en: 'Powers, roots, exponential, logarithmic and trigonometric functions whose argument is another expression.' } },
      { id: 'm6d', status: 'active', href: { lt: 'tema-6-taisykliu-derinimas.html', en: 'tema-6-taisykliu-derinimas.html' },
        title: { lt: 'Taisyklių derinimo pavyzdžiai', en: 'Combining the Rules' },
        desc: { lt: 'Sudėtinė funkcija sandaugoje ar dalmenyje: kelios taisyklės viename skaičiavime.', en: 'A composite function in a product or a quotient: several rules in one calculation.' } },
      { id: 'm6e', status: 'active', href: { lt: 'tema-6-prastinimas.html', en: 'tema-6-prastinimas.html' },
        title: { lt: 'Išvestinių skaičiavimas naudojant prastinimą', en: 'Simplifying Before Differentiating' },
        desc: { lt: 'Trupmenos prastinimas, logaritmo savybės ir skliaustų atskliaudimas prieš diferencijuojant.', en: 'Cancelling common factors, using the logarithm laws and expanding brackets before differentiating.' } },
      { id: 'm61', status: 'active', href: { lt: 'tema-6-ribine-analize.html', en: 'tema-6-ribine-analize.html' },
        title: { lt: 'Ribinė analizė', en: 'Marginal Analysis' },
        desc: { lt: 'Ribinės sąnaudos, pajamos ir pelnas: kaip papildomas pagamintas ir parduotas vienetas keičia įmonės rodiklius.', en: 'Marginal cost, revenue and profit: how one more unit produced and sold changes the company’s figures.' } },
      { id: 'm62', status: 'active', href: { lt: 'tema-6-pokyciu-analize.html', en: 'tema-6-pokyciu-analize.html' },
        title: { lt: 'Pokyčio analizė', en: 'Change Analysis' },
        desc: { lt: 'Išvestinė kaip kitimo greitis: kaip greitai kinta dydis ir kiek jis pasikeis, kai argumentas pakinta nedaug.', en: 'The derivative as a rate of change: how fast a quantity changes and by how much it changes after a small change in the input.' } },
      { id: 'm63', status: 'active', href: { lt: 'tema-6-didejimas-ir-mazejimas.html', en: 'tema-6-didejimas-ir-mazejimas.html' },
        title: { lt: 'Didėjančios ir mažėjančios funkcijos', en: 'Increasing and Decreasing Functions' },
        desc: { lt: 'Išvestinės ženklas parodo, kuriuose intervaluose funkcija didėja, o kuriuose mažėja.', en: 'The sign of the derivative shows on which intervals a function increases and on which it decreases.' } },
      { id: 'm64', status: 'active', href: { lt: 'tema-6-vietiniai-ekstremumai.html', en: 'tema-6-vietiniai-ekstremumai.html' },
        title: { lt: 'Vietiniai ekstremumai', en: 'Relative Extrema' },
        desc: { lt: 'Kritiniai taškai, vietiniai maksimumai ir minimumai.', en: 'Critical points, relative maxima and minima.' } },
      { id: 'm65', status: 'active', href: { lt: 'tema-6-absoliutieji-ekstremumai.html', en: 'tema-6-absoliutieji-ekstremumai.html' },
        title: { lt: 'Absoliutieji ekstremumai', en: 'Absolute Extrema' },
        desc: { lt: 'Didžiausia ir mažiausia funkcijos reikšmė intervale.', en: 'The largest and the smallest value of a function on an interval.' } }
    ],
    t7: [
      { id: 'm71', status: 'active', href: { lt: 'tema-7-pokycio-sparta.html', en: 'tema-7-pokycio-sparta.html' },
        title: { lt: 'Pokyčio sparta', en: 'The Pace of Change' },
        desc: { lt: 'Antroji išvestinė kaip kitimo greičio kitimo greitis: ar dydis kinta vis sparčiau, ar vis lėčiau.', en: 'The second derivative as the rate of change of a rate of change: whether a quantity changes faster and faster or slower and slower.' } },
      { id: 'm72', status: 'active', href: { lt: 'tema-7-funkcijos-iskilumas.html', en: 'tema-7-funkcijos-iskilumas.html' },
        title: { lt: 'Funkcijos iškilumas', en: 'Concavity of a Function' },
        desc: { lt: 'Antrosios išvestinės ženklas parodo, kuriuose intervaluose funkcijos grafikas išgaubtas, o kuriuose įgaubtas.', en: 'The sign of the second derivative shows on which intervals the graph of a function is concave and on which it is convex.' } },
      { id: 'm73', status: 'active', href: { lt: 'tema-7-vingio-taskai.html', en: 'tema-7-vingio-taskai.html' },
        title: { lt: 'Vingio taškai ir mažėjančio rezultatyvumo dėsnis', en: 'Inflection Points and the Law of Diminishing Returns' },
        desc: { lt: 'Taškai, kuriuose pasikeičia grafiko iškilumas, ir riba, nuo kurios papildomi ištekliai duoda vis mažesnį prieaugį.', en: 'Points where the concavity of the graph changes and the level beyond which additional resources bring smaller and smaller gains.' } },
      { id: 'm74', status: 'active', href: { lt: 'tema-7-optimizavimas.html', en: 'tema-7-optimizavimas.html' },
        title: { lt: 'Optimizavimas', en: 'Optimization' },
        desc: { lt: 'Antrasis pakankamasis ekstremumų požymis: didžiausios pajamos ar pelnas ir mažiausios vidutinės sąnaudos.', en: 'The second derivative test: the maximum revenue or profit and the minimum average cost.' } },
      { id: 'm75', status: 'active', href: { lt: 'tema-7-sudetingesni-uzdaviniai.html', en: 'tema-7-sudetingesni-uzdaviniai.html' },
        title: { lt: 'Sudėtingesni optimizavimo uždaviniai', en: 'Advanced Optimization Problems' },
        desc: { lt: 'Tikslo funkciją reikia sudaryti patiems: paklausos funkcija pagal sąlygos duomenis, plotų ir tūrių optimizavimas.', en: 'The objective function has to be set up first: a demand function from the given data, optimizing areas and volumes.' } }
    ],
    t8: [
      { id: 'm8a', status: 'active', href: { lt: 'tema-8-pagrindines-taisykles.html', en: 'tema-8-pagrindines-taisykles.html' },
        title: { lt: 'Pagrindinės dalinių išvestinių skaičiavimo taisyklės', en: 'Basic Rules for Partial Derivatives' },
        desc: { lt: 'Kintamasis, pagal kurį nediferencijuojama, laikomas konstanta: daugianariai, laipsniai ir šaknys.', en: 'The variable that is not differentiated is treated as a constant: polynomials, powers and roots.' } },
      { id: 'm8b', status: 'active', href: { lt: 'tema-8-sandaugos-taisykle.html', en: 'tema-8-sandaugos-taisykle.html' },
        title: { lt: 'Sandaugos išvestinės taisyklė', en: 'The Product Rule' },
        desc: { lt: 'Sandaugos taisyklė taikoma, kai abu daugikliai priklauso nuo kintamojo, pagal kurį diferencijuojama.', en: 'The product rule is needed when both factors depend on the variable of differentiation.' } },
      { id: 'm8c', status: 'active', href: { lt: 'tema-8-dalmens-taisykle.html', en: 'tema-8-dalmens-taisykle.html' },
        title: { lt: 'Dalmens išvestinės taisyklė', en: 'The Quotient Rule' },
        desc: { lt: 'Dalmens taisyklė taikoma, kai vardiklis priklauso nuo kintamojo, pagal kurį diferencijuojama.', en: 'The quotient rule is needed when the denominator depends on the variable of differentiation.' } },
      { id: 'm8d', status: 'active', href: { lt: 'tema-8-sudetines-funkcijos-taisykle.html', en: 'tema-8-sudetines-funkcijos-taisykle.html' },
        title: { lt: 'Sudėtinės funkcijos išvestinės taisyklė', en: 'The Chain Rule' },
        desc: { lt: 'Laipsnis, šaknis, rodiklinė ir logaritminė funkcijos, kurių vidinė funkcija priklauso nuo kelių kintamųjų.', en: 'Powers, roots, exponential and logarithmic functions whose inner function depends on several variables.' } },
      { id: 'm8e', status: 'active', href: { lt: 'tema-8-daugiau-kintamuju.html', en: 'tema-8-daugiau-kintamuju.html' },
        title: { lt: 'Daugiau nei dviejų kintamųjų funkcijos dalinės išvestinės', en: 'Partial Derivatives of Functions of More Than Two Variables' },
        desc: { lt: 'Trijų ir daugiau kintamųjų funkcijos: viena raidė žymi kintamąjį, o visos kitos – konstantas.', en: 'Functions of three or more variables: one letter is the variable and all the others are constants.' } },
      { id: 'm8f', status: 'active', href: { lt: 'tema-8-antros-eiles.html', en: 'tema-8-antros-eiles.html' },
        title: { lt: 'Antros eilės dalinės išvestinės', en: 'Second Order Partial Derivatives' },
        desc: { lt: 'Keturios antros eilės dalinės išvestinės ir mišriųjų dalinių išvestinių lygybė.', en: 'The four second order partial derivatives and the equality of the mixed partial derivatives.' } },
      { id: 'm81', status: 'active', href: { lt: 'tema-8-ribine-analize.html', en: 'tema-8-ribine-analize.html' },
        title: { lt: 'Ribinė analizė', en: 'Marginal Analysis' },
        desc: { lt: 'Du produktus gaminančios įmonės ribinės pajamos, sąnaudos ir pelnas kiekvieno produkto atžvilgiu.', en: 'The marginal revenue, cost and profit of a firm that makes two products, with respect to each product.' } },
      { id: 'm82', status: 'active', href: { lt: 'tema-8-gamybos-funkcija.html', en: 'tema-8-gamybos-funkcija.html' },
        title: { lt: 'Gamybos funkcija', en: 'The Production Function' },
        desc: { lt: 'Gamybos apimties priklausomybė nuo išteklių: ribinis darbo ir kapitalo produktas, Kobo-Daglaso funkcija.', en: 'How output depends on the inputs: the marginal products of labour and capital, the Cobb–Douglas function.' } },
      { id: 'm83', status: 'active', href: { lt: 'tema-8-pokyciu-analize.html', en: 'tema-8-pokyciu-analize.html' },
        title: { lt: 'Pokyčių analizė', en: 'Change Analysis' },
        desc: { lt: 'Dalinė išvestinė kaip kitimo greitis: kaip kinta dydis, kai keičiasi vienas veiksnys, o kiti nekinta.', en: 'The partial derivative as a rate of change: how a quantity changes when one factor changes and the others do not.' } },
      { id: 'm84', status: 'active', href: { lt: 'tema-8-pakaitalai-ir-papildai.html', en: 'tema-8-pakaitalai-ir-papildai.html' },
        title: { lt: 'Pakaitalai ir papildai', en: 'Substitute and Complementary Commodities' },
        desc: { lt: 'Dalinių išvestinių ženklai parodo, ar dvi prekės yra pakaitalai, ar papildai.', en: 'The signs of the partial derivatives show whether two goods are substitutes or complements.' } },
      { id: 'm85', status: 'active', href: { lt: 'tema-8-naudingumo-funkcija.html', en: 'tema-8-naudingumo-funkcija.html' },
        title: { lt: 'Naudingumo funkcija ir ribinė pakeitimo norma', en: 'The Utility Function and the Marginal Rate of Substitution' },
        desc: { lt: 'Abejingumo kreivės, ribinis naudingumas ir kiek vienos prekės vartotojas gali atsisakyti dėl papildomo kitos prekės vieneto.', en: 'Indifference curves, marginal utility and how much of one good a consumer can give up for one more unit of the other.' } },
      { id: 'm86', status: 'active', href: { lt: 'tema-8-techninio-pakeitimo-norma.html', en: 'tema-8-techninio-pakeitimo-norma.html' },
        title: { lt: 'Ribinė techninio pakeitimo norma', en: 'The Marginal Rate of Technical Substitution' },
        desc: { lt: 'Izokvantės ir kiek vieno ištekliaus gali pakeisti papildomas kito ištekliaus vienetas, nekeičiant gamybos apimties.', en: 'Isoquants and how much of one input one more unit of the other input can replace without changing output.' } }
    ],
    t9: [
      { id: 'm91', status: 'active', href: { lt: 'tema-9-optimizavimas.html', en: 'tema-9-optimizavimas.html' },
        title: { lt: 'Pagrindiniai optimizavimo uždaviniai', en: 'Standard Optimization Problems' },
        desc: { lt: 'Kritiniai taškai ir pakankamoji sąlyga: didžiausias dviejų gaminių pelnas, pelnas pagal gamybos funkciją, mažiausios sąnaudos.', en: 'Critical points and the second derivative test: the maximum profit from two products, profit from a production function, the minimum cost.' } },
      { id: 'm92', status: 'active', href: { lt: 'tema-9-sudetingesni-uzdaviniai.html', en: 'tema-9-sudetingesni-uzdaviniai.html' },
        title: { lt: 'Sudėtingesni optimizavimo uždaviniai', en: 'Advanced Optimization Problems' },
        desc: { lt: 'Tikslo funkciją reikia sudaryti pagal situacijos aprašymą: vieta ir atstumai, kainos, biudžeto paskirstymas, sąnaudos.', en: 'The objective function has to be set up from the description of the situation: location and distances, prices, budget allocation, costs.' } },
      { id: 'm93', status: 'active', href: { lt: 'tema-9-salyginis-optimizavimas.html', en: 'tema-9-salyginis-optimizavimas.html' },
        title: { lt: 'Pagrindiniai sąlyginio optimizavimo uždaviniai', en: 'Standard Constrained Optimization Problems' },
        desc: { lt: 'Lagranžo daugiklių metodas: didžiausia gamybos apimtis esant biudžetui, mažiausios sąnaudos esant užsakymui ir Lagranžo daugiklio interpretacija.', en: 'The method of Lagrange multipliers: the maximum output within a budget, the minimum cost of an order and the interpretation of the Lagrange multiplier.' } },
      { id: 'm94', status: 'active', href: { lt: 'tema-9-sudetingesni-salyginiai.html', en: 'tema-9-sudetingesni-salyginiai.html' },
        title: { lt: 'Sudėtingesni sąlyginio optimizavimo uždaviniai', en: 'Advanced Constrained Optimization Problems' },
        desc: { lt: 'Tikslo funkciją ir apribojimą reikia nustatyti iš situacijos aprašymo, dažnai remiantis geometrija.', en: 'The objective function and the constraint have to be found from the description of the situation, often with the help of geometry.' } }
    ],
    t10: [
      { id: 'm10a', status: 'active', href: { lt: 'tema-10-pagrindines-formules.html', en: 'tema-10-pagrindines-formules.html' },
        title: { lt: 'Pagrindinės integravimo formulės', en: 'Basic Integration Formulas' },
        desc: { lt: 'Laipsninės, rodiklinės ir trigonometrinės funkcijos, šaknys ir trupmenos; pointegrinės funkcijos pertvarkymas prieš integruojant.', en: 'Power, exponential and trigonometric functions, roots and fractions; rewriting the integrand before integrating.' } },
      { id: 'm10b', status: 'active', href: { lt: 'tema-10-naudingosios-formules.html', en: 'tema-10-naudingosios-formules.html' },
        title: { lt: 'Naudingosios integravimo formulės', en: 'Useful Integration Formulas' },
        desc: { lt: 'Funkcijos, kurių argumentas yra tiesinė funkcija \\(ax + b\\): laipsniai, šaknys, trupmenos, rodiklinės ir trigonometrinės funkcijos.', en: 'Functions whose argument is a linear function \\(ax + b\\): powers, roots, fractions, exponential and trigonometric functions.' } },
      { id: 'm10c', status: 'active', href: { lt: 'tema-10-kintamojo-keitimas.html', en: 'tema-10-kintamojo-keitimas.html' },
        title: { lt: 'Integravimas kintamojo keitimu', en: 'Integration by Substitution' },
        desc: { lt: 'Naujas kintamasis, jo diferencialas ir grįžimas prie pradinio kintamojo, kai argumentas netiesinis arba po integralu yra funkcija ir jos (beveik) išvestinė.', en: 'A new variable, its differential and the return to the original variable when the argument is non-linear or the integrand includes a function and its (almost) derivative.' } },
      { id: 'm10d', status: 'active', href: { lt: 'tema-10-ivairus-uzdaviniai.html', en: 'tema-10-ivairus-uzdaviniai.html' },
        title: { lt: 'Įvairūs integravimo uždaviniai', en: 'Mixed Integration Problems' },
        desc: { lt: 'Integravimo būdo pasirinkimas: pagrindinės ar naudingosios formulės, pointegrinės funkcijos pertvarkymas ar kintamojo keitimas.', en: 'Choosing the method: basic or useful formulas, rewriting the integrand or substitution.' } },
      { id: 'm101', status: 'active', href: { lt: 'tema-10-ribine-analize.html', en: 'tema-10-ribine-analize.html' },
        title: { lt: 'Ribinė analizė', en: 'Marginal Analysis' },
        desc: { lt: 'Pajamų, sąnaudų ir pelno funkcijų atkūrimas pagal ribinių dydžių funkcijas.', en: 'Recovering the revenue, cost and profit functions from the marginal functions.' } },
      { id: 'm102', status: 'active', href: { lt: 'tema-10-funkcijos-atstatymas.html', en: 'tema-10-funkcijos-atstatymas.html' },
        title: { lt: 'Funkcijos atstatymas', en: 'Recovering a Function' },
        desc: { lt: 'Dydžio funkcijos atstatymas pagal jo kitimo tempą ir vieną žinomą reikšmę.', en: 'Recovering the function of a quantity from its rate of change and one known value.' } }
    ],
    t11: [
      { id: 'm111', status: 'active', href: { lt: 'tema-11-sukauptas-kiekis.html', en: 'tema-11-sukauptas-kiekis.html' },
        title: { lt: 'Sukaupto kiekio skaičiavimas', en: 'Accumulated Amount' },
        desc: { lt: 'Bendras dydžio pokytis per laikotarpį arba gamybos kiekių intervale, kai žinomas jo kitimo tempas ar ribinio dydžio funkcija.', en: 'The total change of a quantity over a period of time or an interval of output when its rate of change or marginal function is known.' } },
      { id: 'm112', status: 'active', href: { lt: 'tema-11-vidutine-reiksme.html', en: 'tema-11-vidutine-reiksme.html' },
        title: { lt: 'Vidutinė funkcijos reikšmė', en: 'Average Value of a Function' },
        desc: { lt: 'Tolydžiai kintančio dydžio – kainos, klientų skaičiaus ar ribinių sąnaudų – vidutinė reikšmė intervale.', en: 'The average value of a continuously changing quantity – a price, the number of customers or the marginal cost – over an interval.' } },
      { id: 'm113', status: 'active', href: { lt: 'tema-11-alternatyvu-palyginimas.html', en: 'tema-11-alternatyvu-palyginimas.html' },
        title: { lt: 'Alternatyvų palyginimas', en: 'Comparison of Alternatives' },
        desc: { lt: 'Dviejų technologijų, strategijų ar prekybos vietų palyginimas pagal plotą tarp jų tempų kreivių.', en: 'Comparing two technologies, strategies or sales locations by the area between their rate curves.' } },
      { id: 'm114', status: 'active', href: { lt: 'tema-11-gini-indeksas.html', en: 'tema-11-gini-indeksas.html' },
        title: { lt: 'Gini indeksas', en: 'Gini Index' },
        desc: { lt: 'Lorenco kreivė ir pajamų, turto ar pardavimų pasiskirstymo nelygybės matas – Gini indeksas.', en: 'The Lorenz curve and the measure of inequality in the distribution of income, wealth or sales – the Gini index.' } },
      { id: 'm115', status: 'active', href: { lt: 'tema-11-vartotoju-ir-gamintoju-pervirsis.html', en: 'tema-11-vartotoju-ir-gamintoju-pervirsis.html' },
        title: { lt: 'Vartotojų ir gamintojų perviršis', en: 'Consumers’ and Producers’ Surplus' },
        desc: { lt: 'Vartotojų ir gamintojų nauda rinkos pusiausvyros sąlygomis – plotai tarp paklausos, pasiūlos kreivių ir kainos tiesės.', en: 'The benefit to consumers and producers at market equilibrium – the areas between the demand and supply curves and the price line.' } }
    ]
  };


  /* Puslapiai: failo vardas kiekviena kalba ir tėvinis puslapis (kelio juostai).
     Kai sukursite anglišką puslapį, įrašykite jo failo vardą į href.en. */
  var PAGES = {
    home:    { href: { lt: 'index.html', en: 'index.html' } },
    t1:      { parent: 'home', href: { lt: 'tema-1.html', en: 'tema-1.html' },
               title: { lt: '1 tema', en: 'Topic 1' } },
    dep:     { parent: 't1', topic: 't1', model: 'dep', href: { lt: 'tema-1-nusidevejimas.html', en: 'tema-1-nusidevejimas.html' },
               title: { lt: 'Tiesinis nusidėvėjimas', en: 'Linear Depreciation' } },
    eq:      { parent: 't1', topic: 't1', model: 'eq', href: { lt: 'tema-1-rinkos-pusiausvyra.html', en: 'tema-1-rinkos-pusiausvyra.html' },
               title: { lt: 'Rinkos pusiausvyra', en: 'Market Equilibrium' } },
    be:      { parent: 't1', topic: 't1', model: 'be', href: { lt: 'tema-1-pajamos-sanaudos-pelnas.html', en: 'tema-1-pajamos-sanaudos-pelnas.html' },
               title: { lt: 'Pajamos, sąnaudos, pelnas ir lūžio taškas', en: 'Cost, Revenue, Profit, and Break-Even Point' } },
    t2:      { parent: 'home', href: { lt: 'tema-2.html', en: 'tema-2.html' },
               title: { lt: '2 tema', en: 'Topic 2' } },
    m21:     { parent: 't2', topic: 't2', model: 'm21', href: { lt: 'tema-2-pagrindiniai-veiksmai.html', en: 'tema-2-pagrindiniai-veiksmai.html' },
               title: { lt: 'Pagrindinių matricų veiksmų taikymai', en: 'Basic Matrix Operations' } },
    m22:     { parent: 't2', topic: 't2', model: 'm22', href: { lt: 'tema-2-sudetingesni-veiksmai.html', en: 'tema-2-sudetingesni-veiksmai.html' },
               title: { lt: 'Sudėtingesni matricų veiksmų taikymai', en: 'Advanced Matrix Applications' } },
    m23:     { parent: 't2', topic: 't2', model: 'm23', href: { lt: 'tema-2-rinkos-dalies-prognozavimas.html', en: 'tema-2-rinkos-dalies-prognozavimas.html' },
               title: { lt: 'Rinkos dalies prognozavimas', en: 'Market Share Prediction Using Markov Chains' } },
    t3:      { parent: 'home', href: { lt: 'tema-3.html', en: 'tema-3.html' },
               title: { lt: '3 tema', en: 'Topic 3' } },
    m31:     { parent: 't3', topic: 't3', model: 'm31', href: { lt: 'tema-3-planavimas-vienintelis.html', en: 'tema-3-planavimas-vienintelis.html' },
               title: { lt: 'Racionalusis planavimas (vienintelis sprendinys)', en: 'Rational Planning (Unique Solution)' } },
    m32:     { parent: 't3', topic: 't3', model: 'm32', href: { lt: 'tema-3-planavimas-daug.html', en: 'tema-3-planavimas-daug.html' },
               title: { lt: 'Racionalusis planavimas (daug sprendinių)', en: 'Rational Planning (Infinitely Many Solutions)' } },
    m33:     { parent: 't3', topic: 't3', model: 'm33', href: { lt: 'tema-3-stabiliosios-rinkos-dalys.html', en: 'tema-3-stabiliosios-rinkos-dalys.html' },
               title: { lt: 'Stabiliosios rinkos dalys', en: 'Long-Run Market Shares' } },
    t4:      { parent: 'home', href: { lt: 'tema-4.html', en: 'tema-4.html' },
               title: { lt: '4 tema', en: 'Topic 4' } },
    m41:     { parent: 't4', topic: 't4', model: 'm41', href: { lt: 'tema-4-nelygybiu-sistemos.html', en: 'tema-4-nelygybiu-sistemos.html' },
               title: { lt: 'Tiesinių nelygybių sistemos', en: 'Systems of Linear Inequalities' } },
    m42:     { parent: 't4', topic: 't4', model: 'm42', href: { lt: 'tema-4-maksimizavimas.html', en: 'tema-4-maksimizavimas.html' },
               title: { lt: 'Standartiniai maksimizavimo uždaviniai', en: 'Standard Maximization Problems' } },
    m43:     { parent: 't4', topic: 't4', model: 'm43', href: { lt: 'tema-4-minimizavimas.html', en: 'tema-4-minimizavimas.html' },
               title: { lt: 'Standartiniai minimizavimo uždaviniai', en: 'Standard Minimization Problems' } },
    m44:     { parent: 't4', topic: 't4', model: 'm44', href: { lt: 'tema-4-nestandartiniai.html', en: 'tema-4-nestandartiniai.html' },
               title: { lt: 'Nestandartiniai uždaviniai', en: 'Non-standard Problems' } },
    t5:      { parent: 'home', href: { lt: 'tema-5.html', en: 'tema-5.html' },
               title: { lt: '5 tema', en: 'Topic 5' } },
    m51:     { parent: 't5', topic: 't5', model: 'm51', href: { lt: 'tema-5-maksimizavimas.html', en: 'tema-5-maksimizavimas.html' },
               title: { lt: 'Standartiniai maksimizavimo uždaviniai', en: 'Standard Maximization Problems' } },
    m52:     { parent: 't5', topic: 't5', model: 'm52', href: { lt: 'tema-5-minimizavimas.html', en: 'tema-5-minimizavimas.html' },
               title: { lt: 'Standartiniai minimizavimo uždaviniai', en: 'Standard Minimization Problems' } },
    t6:      { parent: 'home', href: { lt: 'tema-6.html', en: 'tema-6.html' },
               title: { lt: '6 tema', en: 'Topic 6' } },
    m6a:     { parent: 't6', topic: 't6', model: 'm6a', href: { lt: 'tema-6-daugiklio-sumos-taisykles.html', en: 'tema-6-daugiklio-sumos-taisykles.html' },
               title: { lt: 'Pastovaus daugiklio, sumos ir skirtumo išvestinių taisyklės', en: 'The Constant Multiple, Sum and Difference Rules' } },
    m6b:     { parent: 't6', topic: 't6', model: 'm6b', href: { lt: 'tema-6-sandaugos-dalmens-taisykles.html', en: 'tema-6-sandaugos-dalmens-taisykles.html' },
               title: { lt: 'Sandaugos ir dalmens išvestinių taisyklės', en: 'The Product and Quotient Rules' } },
    m6c:     { parent: 't6', topic: 't6', model: 'm6c', href: { lt: 'tema-6-sudetines-funkcijos-taisykle.html', en: 'tema-6-sudetines-funkcijos-taisykle.html' },
               title: { lt: 'Sudėtinės funkcijos išvestinės taisyklė', en: 'The Chain Rule' } },
    m6d:     { parent: 't6', topic: 't6', model: 'm6d', href: { lt: 'tema-6-taisykliu-derinimas.html', en: 'tema-6-taisykliu-derinimas.html' },
               title: { lt: 'Taisyklių derinimo pavyzdžiai', en: 'Combining the Rules' } },
    m6e:     { parent: 't6', topic: 't6', model: 'm6e', href: { lt: 'tema-6-prastinimas.html', en: 'tema-6-prastinimas.html' },
               title: { lt: 'Išvestinių skaičiavimas naudojant prastinimą', en: 'Simplifying Before Differentiating' } },
    m61:     { parent: 't6', topic: 't6', model: 'm61', href: { lt: 'tema-6-ribine-analize.html', en: 'tema-6-ribine-analize.html' },
               title: { lt: 'Ribinė analizė', en: 'Marginal Analysis' } },
    m62:     { parent: 't6', topic: 't6', model: 'm62', href: { lt: 'tema-6-pokyciu-analize.html', en: 'tema-6-pokyciu-analize.html' },
               title: { lt: 'Pokyčio analizė', en: 'Change Analysis' } },
    m63:     { parent: 't6', topic: 't6', model: 'm63', href: { lt: 'tema-6-didejimas-ir-mazejimas.html', en: 'tema-6-didejimas-ir-mazejimas.html' },
               title: { lt: 'Didėjančios ir mažėjančios funkcijos', en: 'Increasing and Decreasing Functions' } },
    m64:     { parent: 't6', topic: 't6', model: 'm64', href: { lt: 'tema-6-vietiniai-ekstremumai.html', en: 'tema-6-vietiniai-ekstremumai.html' },
               title: { lt: 'Vietiniai ekstremumai', en: 'Relative Extrema' } },
    m65:     { parent: 't6', topic: 't6', model: 'm65', href: { lt: 'tema-6-absoliutieji-ekstremumai.html', en: 'tema-6-absoliutieji-ekstremumai.html' },
               title: { lt: 'Absoliutieji ekstremumai', en: 'Absolute Extrema' } },
    t7:      { parent: 'home', href: { lt: 'tema-7.html', en: 'tema-7.html' },
               title: { lt: '7 tema', en: 'Topic 7' } },
    m71:     { parent: 't7', topic: 't7', model: 'm71', href: { lt: 'tema-7-pokycio-sparta.html', en: 'tema-7-pokycio-sparta.html' },
               title: { lt: 'Pokyčio sparta', en: 'The Pace of Change' } },
    m72:     { parent: 't7', topic: 't7', model: 'm72', href: { lt: 'tema-7-funkcijos-iskilumas.html', en: 'tema-7-funkcijos-iskilumas.html' },
               title: { lt: 'Funkcijos iškilumas', en: 'Concavity of a Function' } },
    m73:     { parent: 't7', topic: 't7', model: 'm73', href: { lt: 'tema-7-vingio-taskai.html', en: 'tema-7-vingio-taskai.html' },
               title: { lt: 'Vingio taškai ir mažėjančio rezultatyvumo dėsnis', en: 'Inflection Points and the Law of Diminishing Returns' } },
    m74:     { parent: 't7', topic: 't7', model: 'm74', href: { lt: 'tema-7-optimizavimas.html', en: 'tema-7-optimizavimas.html' },
               title: { lt: 'Optimizavimas', en: 'Optimization' } },
    m75:     { parent: 't7', topic: 't7', model: 'm75', href: { lt: 'tema-7-sudetingesni-uzdaviniai.html', en: 'tema-7-sudetingesni-uzdaviniai.html' },
               title: { lt: 'Sudėtingesni optimizavimo uždaviniai', en: 'Advanced Optimization Problems' } },
    t8:      { parent: 'home', href: { lt: 'tema-8.html', en: 'tema-8.html' },
               title: { lt: '8 tema', en: 'Topic 8' } },
    m8a:     { parent: 't8', topic: 't8', model: 'm8a', href: { lt: 'tema-8-pagrindines-taisykles.html', en: 'tema-8-pagrindines-taisykles.html' },
               title: { lt: 'Pagrindinės dalinių išvestinių skaičiavimo taisyklės', en: 'Basic Rules for Partial Derivatives' } },
    m8b:     { parent: 't8', topic: 't8', model: 'm8b', href: { lt: 'tema-8-sandaugos-taisykle.html', en: 'tema-8-sandaugos-taisykle.html' },
               title: { lt: 'Sandaugos išvestinės taisyklė', en: 'The Product Rule' } },
    m8c:     { parent: 't8', topic: 't8', model: 'm8c', href: { lt: 'tema-8-dalmens-taisykle.html', en: 'tema-8-dalmens-taisykle.html' },
               title: { lt: 'Dalmens išvestinės taisyklė', en: 'The Quotient Rule' } },
    m8d:     { parent: 't8', topic: 't8', model: 'm8d', href: { lt: 'tema-8-sudetines-funkcijos-taisykle.html', en: 'tema-8-sudetines-funkcijos-taisykle.html' },
               title: { lt: 'Sudėtinės funkcijos išvestinės taisyklė', en: 'The Chain Rule' } },
    m8e:     { parent: 't8', topic: 't8', model: 'm8e', href: { lt: 'tema-8-daugiau-kintamuju.html', en: 'tema-8-daugiau-kintamuju.html' },
               title: { lt: 'Daugiau nei dviejų kintamųjų funkcijos dalinės išvestinės', en: 'Partial Derivatives of Functions of More Than Two Variables' } },
    m8f:     { parent: 't8', topic: 't8', model: 'm8f', href: { lt: 'tema-8-antros-eiles.html', en: 'tema-8-antros-eiles.html' },
               title: { lt: 'Antros eilės dalinės išvestinės', en: 'Second Order Partial Derivatives' } },
    m81:     { parent: 't8', topic: 't8', model: 'm81', href: { lt: 'tema-8-ribine-analize.html', en: 'tema-8-ribine-analize.html' },
               title: { lt: 'Ribinė analizė', en: 'Marginal Analysis' } },
    m82:     { parent: 't8', topic: 't8', model: 'm82', href: { lt: 'tema-8-gamybos-funkcija.html', en: 'tema-8-gamybos-funkcija.html' },
               title: { lt: 'Gamybos funkcija', en: 'The Production Function' } },
    m83:     { parent: 't8', topic: 't8', model: 'm83', href: { lt: 'tema-8-pokyciu-analize.html', en: 'tema-8-pokyciu-analize.html' },
               title: { lt: 'Pokyčių analizė', en: 'Change Analysis' } },
    m84:     { parent: 't8', topic: 't8', model: 'm84', href: { lt: 'tema-8-pakaitalai-ir-papildai.html', en: 'tema-8-pakaitalai-ir-papildai.html' },
               title: { lt: 'Pakaitalai ir papildai', en: 'Substitute and Complementary Commodities' } },
    m85:     { parent: 't8', topic: 't8', model: 'm85', href: { lt: 'tema-8-naudingumo-funkcija.html', en: 'tema-8-naudingumo-funkcija.html' },
               title: { lt: 'Naudingumo funkcija ir ribinė pakeitimo norma', en: 'The Utility Function and the Marginal Rate of Substitution' } },
    m86:     { parent: 't8', topic: 't8', model: 'm86', href: { lt: 'tema-8-techninio-pakeitimo-norma.html', en: 'tema-8-techninio-pakeitimo-norma.html' },
               title: { lt: 'Ribinė techninio pakeitimo norma', en: 'The Marginal Rate of Technical Substitution' } },
    t9:      { parent: 'home', href: { lt: 'tema-9.html', en: 'tema-9.html' },
               title: { lt: '9 tema', en: 'Topic 9' } },
    m91:     { parent: 't9', topic: 't9', model: 'm91', href: { lt: 'tema-9-optimizavimas.html', en: 'tema-9-optimizavimas.html' },
               title: { lt: 'Pagrindiniai optimizavimo uždaviniai', en: 'Standard Optimization Problems' } },
    m92:     { parent: 't9', topic: 't9', model: 'm92', href: { lt: 'tema-9-sudetingesni-uzdaviniai.html', en: 'tema-9-sudetingesni-uzdaviniai.html' },
               title: { lt: 'Sudėtingesni optimizavimo uždaviniai', en: 'Advanced Optimization Problems' } },
    m93:     { parent: 't9', topic: 't9', model: 'm93', href: { lt: 'tema-9-salyginis-optimizavimas.html', en: 'tema-9-salyginis-optimizavimas.html' },
               title: { lt: 'Pagrindiniai sąlyginio optimizavimo uždaviniai', en: 'Standard Constrained Optimization Problems' } },
    m94:     { parent: 't9', topic: 't9', model: 'm94', href: { lt: 'tema-9-sudetingesni-salyginiai.html', en: 'tema-9-sudetingesni-salyginiai.html' },
               title: { lt: 'Sudėtingesni sąlyginio optimizavimo uždaviniai', en: 'Advanced Constrained Optimization Problems' } },
    t10:     { parent: 'home', href: { lt: 'tema-10.html', en: 'tema-10.html' },
               title: { lt: '10 tema', en: 'Topic 10' } },
    t11:     { parent: 'home', href: { lt: 'tema-11.html', en: 'tema-11.html' },
               title: { lt: '11 tema', en: 'Topic 11' } },
    m10a:    { parent: 't10', topic: 't10', model: 'm10a', href: { lt: 'tema-10-pagrindines-formules.html', en: 'tema-10-pagrindines-formules.html' },
               title: { lt: 'Pagrindinės integravimo formulės', en: 'Basic Integration Formulas' } },
    m10b:    { parent: 't10', topic: 't10', model: 'm10b', href: { lt: 'tema-10-naudingosios-formules.html', en: 'tema-10-naudingosios-formules.html' },
               title: { lt: 'Naudingosios integravimo formulės', en: 'Useful Integration Formulas' } },
    m10c:    { parent: 't10', topic: 't10', model: 'm10c', href: { lt: 'tema-10-kintamojo-keitimas.html', en: 'tema-10-kintamojo-keitimas.html' },
               title: { lt: 'Integravimas kintamojo keitimu', en: 'Integration by Substitution' } },
    m10d:    { parent: 't10', topic: 't10', model: 'm10d', href: { lt: 'tema-10-ivairus-uzdaviniai.html', en: 'tema-10-ivairus-uzdaviniai.html' },
               title: { lt: 'Įvairūs integravimo uždaviniai', en: 'Mixed Integration Problems' } },
    m101:    { parent: 't10', topic: 't10', model: 'm101', href: { lt: 'tema-10-ribine-analize.html', en: 'tema-10-ribine-analize.html' },
               title: { lt: 'Ribinė analizė', en: 'Marginal Analysis' } },
    m102:    { parent: 't10', topic: 't10', model: 'm102', href: { lt: 'tema-10-funkcijos-atstatymas.html', en: 'tema-10-funkcijos-atstatymas.html' },
               title: { lt: 'Funkcijos atstatymas', en: 'Recovering a Function' } },
    m111:    { parent: 't11', topic: 't11', model: 'm111', href: { lt: 'tema-11-sukauptas-kiekis.html', en: 'tema-11-sukauptas-kiekis.html' },
               title: { lt: 'Sukaupto kiekio skaičiavimas', en: 'Accumulated Amount' } },
    m112:    { parent: 't11', topic: 't11', model: 'm112', href: { lt: 'tema-11-vidutine-reiksme.html', en: 'tema-11-vidutine-reiksme.html' },
               title: { lt: 'Vidutinė funkcijos reikšmė', en: 'Average Value of a Function' } },
    m113:    { parent: 't11', topic: 't11', model: 'm113', href: { lt: 'tema-11-alternatyvu-palyginimas.html', en: 'tema-11-alternatyvu-palyginimas.html' },
               title: { lt: 'Alternatyvų palyginimas', en: 'Comparison of Alternatives' } },
    m114:    { parent: 't11', topic: 't11', model: 'm114', href: { lt: 'tema-11-gini-indeksas.html', en: 'tema-11-gini-indeksas.html' },
               title: { lt: 'Gini indeksas', en: 'Gini Index' } },
    m115:    { parent: 't11', topic: 't11', model: 'm115', href: { lt: 'tema-11-vartotoju-ir-gamintoju-pervirsis.html', en: 'tema-11-vartotoju-ir-gamintoju-pervirsis.html' },
               title: { lt: 'Vartotojų ir gamintojų perviršis', en: 'Consumers’ and Producers’ Surplus' } },
    means:   { parent: 't1', topic: 't1', model: 'means', href: { lt: 'tema-1-gamybos-priemoniu-pasirinkimas.html', en: 'tema-1-gamybos-priemoniu-pasirinkimas.html' },
               title: { lt: 'Gamybos priemonių pasirinkimas', en: 'Choice of the Means of Production' } },
    midterm: { parent: 'home', href: { lt: 'tarpinis-egzaminas.html', en: 'tarpinis-egzaminas.html' },
               title: { lt: 'Tarpinis egzaminas', en: 'Midterm exam' } },
    final:   { parent: 'home', href: { lt: 'baigiamasis-egzaminas.html', en: 'baigiamasis-egzaminas.html' },
               title: { lt: 'Baigiamasis egzaminas', en: 'Final exam' } }
  };

  /* ------------------------------------------------------------------
     Pagalbinės funkcijos
     ------------------------------------------------------------------ */
  var LANG = (document.documentElement.lang || 'lt').slice(0, 2) === 'en' ? 'en' : 'lt';
  var OTHER = LANG === 'lt' ? 'en' : 'lt';
  var T = UI[LANG];
  var PAGE = document.body.getAttribute('data-page') || 'home';
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function tr(obj) { return obj ? (obj[LANG] || obj.lt || '') : ''; }

  var ICON = {
    brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    chevR: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M6 13l6 6 6-6"/></svg>',
    restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>',
    slider: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>'
  };

  /* ------------------------------------------------------------------
     3. ANTRAŠTĖ, KELIAS, PORAŠTĖ, KALBOS PERJUNGIKLIS
     ------------------------------------------------------------------ */
  function counterpartHref() {
    var p = PAGES[PAGE];
    var target = p && p.href && p.href[OTHER];
    return '../' + OTHER + '/' + (target || 'index.html');
  }

  function buildHeader() {
    var h = $('#site-header');
    if (!h) return;
    var cur = '<span aria-current="true" lang="' + LANG + '">' + LANG.toUpperCase() + '</span>';
    var oth = '<a href="' + counterpartHref() + '" hreflang="' + OTHER + '" lang="' + OTHER + '">' + OTHER.toUpperCase() + '</a>';
    var p = PAGES[PAGE];
    var back = '';
    if (p && p.parent && PAGES[p.parent]) {
      var par = PAGES[p.parent];
      var parTitle = p.parent === 'home' ? T.home : tr(par.title);
      back = '<a class="back-btn" href="' + par.href[LANG] + '" aria-label="' + esc(T.backTo(parTitle)) + '">' +
        ICON.chevL + '<span>' + esc(T.back) + '</span></a>';
      h.classList.add('has-back');
    }
    h.innerHTML =
      '<a class="skip" href="#main">' + esc(T.skip) + '</a>' +
      '<div class="wrap">' +
        '<div class="head-left">' + back +
        '<a class="brand" href="index.html" aria-label="' + esc(T.courseShort) + '"><span class="brand-mark">' + ICON.brand + '</span><span class="brand-text">' + esc(T.courseShort) + '</span></a>' +
        '</div>' +
        '<nav class="lang-switch" aria-label="' + esc(T.langLabel) + '">' +
          (LANG === 'lt' ? cur + oth : oth + cur) +
        '</nav>' +
      '</div>';
  }

  function buildCrumbs() {
    var box = $('#crumbs');
    if (!box || PAGE === 'home') return;
    var chain = [];
    var key = PAGE;
    while (key) { chain.unshift(key); key = PAGES[key] && PAGES[key].parent; }
    var html = '<ol>';
    chain.forEach(function (k, i) {
      var p = PAGES[k];
      var label = k === 'home' ? T.home : tr(p.title);
      if (i === chain.length - 1) {
        html += '<li><span aria-current="page">' + esc(label) + '</span></li>';
      } else {
        html += '<li><a href="' + p.href[LANG] + '">' + esc(label) + '</a></li>';
      }
    });
    box.setAttribute('aria-label', T.breadcrumbs);
    box.innerHTML = html + '</ol>';
  }

  function buildFooter() {
    var f = $('#site-footer');
    if (!f) return;
    f.innerHTML = '<div class="wrap"><p><strong>' + esc(T.courseFull) + '</strong></p>' +
      '<p class="credit">' + esc(T.credit) + '</p></div>';
  }

  /* ------------------------------------------------------------------
     4. PAGRINDINIO PUSLAPIO STRUKTŪRA IR MODELIŲ KORTELĖS
     ------------------------------------------------------------------ */
  function buildCoursePath() {
    var box = $('#course-path');
    if (!box) return;
    var html = '';
    COURSE.forEach(function (item) {
      var title = esc(tr(item.title));
      if (item.type === 'exam' && !(item.href && item.href[LANG])) {
        html += '<li class="is-exam is-soon"><span class="node">' + ICON.flag + '</span>' +
          '<div class="path-card" aria-disabled="true"><span class="body"><span class="kicker-row"><span class="kicker">' + esc(T.exam) + '</span>' +
          '<span class="badge">' + esc(T.soon) + '</span></span><span class="title">' + title + '</span></span></div></li>';
      } else if (item.type === 'exam') {
        html += '<li class="is-exam"><span class="node">' + ICON.flag + '</span>' +
          '<a class="path-card" href="' + item.href[LANG] + '"><span><span class="kicker">' + esc(T.exam) + '</span>' +
          '<span class="title">' + title + '</span></span>' + ICON.chevR + '</a></li>';
      } else if (item.status === 'active' && item.href && item.href[LANG]) {
        html += '<li class="is-active"><span class="node" aria-hidden="true">' + item.num + '</span>' +
          '<a class="path-card" href="' + item.href[LANG] + '"><span><span class="kicker">' + esc(T.topicN(item.num)) + '</span>' +
          '<span class="title">' + title + '</span></span>' + ICON.chevR + '</a></li>';
      } else {
        html += '<li class="is-soon"><span class="node" aria-hidden="true">' + item.num + '</span>' +
          '<div class="path-card" aria-disabled="true"><span class="body"><span class="kicker-row"><span class="kicker">' + esc(T.topicN(item.num)) + '</span>' +
          '<span class="badge">' + esc(T.soon) + '</span></span><span class="title">' + title + '</span></span></div></li>';
      }
    });
    box.innerHTML = html;
  }

  function buildModelGrid() {
    $all('[data-models]').forEach(function (box) {
      var list = MODELS[box.getAttribute('data-models')] || [];
      /* data-only / data-skip: rodyti tik nurodytus arba praleisti nurodytus skyrius (numeracija – rodomame sąraše) */
      var only = (box.getAttribute('data-only') || '').split(' ').filter(Boolean);
      var skip = (box.getAttribute('data-skip') || '').split(' ').filter(Boolean);
      var html = '', n = 0;
      list.forEach(function (m) {
        if (only.length && only.indexOf(m.id) < 0) return;
        if (skip.indexOf(m.id) >= 0) return;
        n++;
        var head = '<span class="m-no">' + esc(T.chapterN(n)) + '</span><h3>' + esc(tr(m.title)) + '</h3>' +
          '<p>' + tr(m.desc) + '</p>';
        if (m.status === 'active' && m.href && m.href[LANG]) {
          html += '<a class="model-card" href="' + m.href[LANG] + '">' + head +
            '<span class="foot"><span class="go">' + esc(T.open) + ' ' + ICON.arrowR + '</span></span></a>';
        } else {
          html += '<div class="model-card is-soon" aria-disabled="true">' + head +
            '<span class="foot"><span class="badge">' + esc(T.soon) + '</span></span></div>';
        }
      });
      box.innerHTML = html;
    });
  }

  function buildPager() {
    var box = $('#pager');
    var p = PAGES[PAGE];
    if (!box || !p || !p.parent) return;
    var parent = PAGES[p.parent];
    var html = '<a class="prev" href="' + parent.href[LANG] + '"><span class="dir">← ' + esc(T.back) + '</span>' +
      '<span class="t">' + esc(p.parent === 'home' ? T.home : tr(parent.title)) + '</span></a>';
    if (p.topic && p.model) {
      var list = MODELS[p.topic] || [];
      var idx = -1;
      list.forEach(function (m, i) { if (m.id === p.model) idx = i; });
      var nxt = list[idx + 1], nextLbl = T.nextChapter;
      if (nxt) {
        if (nxt.status === 'active' && nxt.href && nxt.href[LANG]) {
          html += '<a class="next" href="' + nxt.href[LANG] + '"><span class="dir">' + esc(nextLbl) + ' →</span>' +
            '<span class="t">' + esc(tr(nxt.title)) + '</span></a>';
        } else {
          html += '<div class="pager-soon next" aria-disabled="true"><span class="dir">' + esc(nextLbl) + '</span>' +
            '<span class="t">' + esc(tr(nxt.title)) + ' <span class="badge">' + esc(T.soon) + '</span></span></div>';
        }
      }
    }
    box.innerHTML = html;
  }

  /* ------------------------------------------------------------------
     5. SPRENDIMO PAVYZDŽIAI SU ŽINGSNIAIS
     Žymėjimas HTML: <article class="example"> ... <section class="step"> ...
     Paskutinis žingsnis su klase step--answer rodomas kaip atsakymas.
     ------------------------------------------------------------------ */
  function initExample(ex) {
    var items = $all('.step', ex);
    if (!items.length) return;
    var numbered = items.filter(function (s) { return !s.classList.contains('step--answer'); }).length;
    var shown = 0;

    items.forEach(function (s) { s.hidden = true; s.setAttribute('tabindex', '-1'); });

    var ctr = document.createElement('div');
    ctr.className = 'step-controls';
    ctr.innerHTML =
      '<div class="progress"><span class="progress-text" aria-live="polite"></span>' +
      '<span class="progress-bar" aria-hidden="true"><span></span></span></div>' +
      '<button type="button" class="btn btn-primary js-next"></button>' +
      '<button type="button" class="btn btn-ghost js-all">' + esc(T.showAll) + '</button>';
    ex.appendChild(ctr);

    var btnNext = $('.js-next', ctr);
    var btnAll = $('.js-all', ctr);
    var txt = $('.progress-text', ctr);
    var bar = $('.progress-bar span', ctr);

    function update() {
      txt.textContent = T.stepOf(Math.min(shown, numbered), numbered);
      bar.style.width = (shown / items.length * 100) + '%';
      if (shown >= items.length) {
        btnNext.innerHTML = ICON.restart + '<span>' + esc(T.restart) + '</span>';
        btnNext.className = 'btn btn-ghost js-next';
        btnAll.hidden = true;
      } else {
        var isAnswerNext = items[shown].classList.contains('step--answer');
        btnNext.innerHTML = ICON.next + '<span>' + esc(isAnswerNext ? T.showAnswerStep : T.nextStep) + '</span>';
        btnNext.className = 'btn btn-primary js-next';
        btnAll.hidden = false;
      }
    }

    function reveal(s) {
      s.hidden = false;
      s.classList.remove('is-new');
      void s.offsetWidth; // leidžia animacijai prasidėti iš naujo
      s.classList.add('is-new');
    }

    btnNext.addEventListener('click', function () {
      if (shown >= items.length) {
        items.forEach(function (s) { s.hidden = true; s.classList.remove('is-new'); });
        shown = 0;
        update();
        ex.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      reveal(items[shown]);
      shown++;
      update();
      ctr.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'nearest' });
    });

    btnAll.addEventListener('click', function () {
      for (; shown < items.length; shown++) reveal(items[shown]);
      update();
    });

    update();
  }

  /* ------------------------------------------------------------------
     6. TESTO KLAUSIMAI
     Atviras:  <article class="q" data-type="open" data-time="1,5">
                 <p class="q-text">…</p>
                 <div class="q-answer">…</div>
                 <div class="q-solution">…</div>   (neprivaloma)
               </article>
     Variantai: <article class="q" data-type="mc">
                 <p class="q-text">…</p>
                 <ol class="q-options"><li data-correct>…</li><li>…</li></ol>
                 <div class="q-explain">…</div>     (neprivaloma)
               </article>
     ------------------------------------------------------------------ */
  function initQuestion(q, index, numbering) {
    var type = q.getAttribute('data-type') || 'open';
    var meta = document.createElement('div');
    meta.className = 'q-meta';
    var label = numbering === 'task' ? T.taskN(index + 1) : T.question(index + 1);
    var left = '<span><span class="q-num">' + esc(label) + '</span>' +
      (q.hasAttribute('data-draft') ? ' <span class="badge badge--draft">' + esc(T.draft) + '</span>' : '') + '</span>';
    var time = q.getAttribute('data-time');
    var right = time ? '<span class="q-time" title="' + esc(T.timeTitle) + '">' + ICON.clock + esc(T.minutes(time)) + '</span>' :
      (type === 'mc' ? '<span class="q-kind">' + esc(T.mcQ) + '</span>' : '');
    meta.innerHTML = left + right;
    q.insertBefore(meta, q.firstChild);

    if (type === 'mc') initMC(q); else initOpen(q);
  }

  function wrapReveal(el, cls, label) {
    el.classList.add('q-reveal', cls);
    var lab = document.createElement('span');
    lab.className = 'label';
    lab.textContent = label;
    el.insertBefore(lab, el.firstChild);
    el.hidden = true;
    if (!el.id) el.id = 'r' + Math.random().toString(36).slice(2, 9);
  }

  function toggleButton(target, showLabel, hideLabel, primary) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn ' + (primary ? 'btn-primary' : 'btn-soft');
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', target.id);
    b.textContent = showLabel;
    b.addEventListener('click', function () {
      var open = target.hidden;
      target.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? hideLabel : showLabel;
    });
    return b;
  }

  function initOpen(q) {
    var ans = $('.q-answer', q);
    var sol = $('.q-solution', q);
    var hint = document.createElement('p');
    hint.className = 'q-hint';
    hint.textContent = T.solveFirst;
    var text = $('.q-text', q);
    if (text) text.insertAdjacentElement('afterend', hint);

    var actions = document.createElement('div');
    actions.className = 'q-actions';
    if (ans) {
      wrapReveal(ans, 'q-answer', T.answer);
      actions.appendChild(toggleButton(ans, T.showAnswer, T.hideAnswer, true));
    }
    if (sol) {
      wrapReveal(sol, 'q-solution', T.solution);
      actions.appendChild(toggleButton(sol, T.showSolution, T.hideSolution, false));
    }
    hint.insertAdjacentElement('afterend', actions);
    // Atsakymas ir sprendimas – po mygtukais
    if (ans) actions.insertAdjacentElement('afterend', ans);
    if (sol) (ans || actions).insertAdjacentElement('afterend', sol);
  }

  function initMC(q) {
    var list = $('.q-options', q);
    if (!list) return;
    var explain = $('.q-explain', q);
    if (explain) wrapReveal(explain, 'q-explain', T.explanation);
    var letters = 'ABCDEFGH';
    var opts = $all('li', list);
    var feedback = document.createElement('p');
    feedback.className = 'q-feedback';
    feedback.hidden = true;
    feedback.setAttribute('aria-live', 'polite');
    list.insertAdjacentElement('afterend', feedback);
    if (explain) feedback.insertAdjacentElement('afterend', explain);

    var retry = document.createElement('div');
    retry.className = 'q-actions';
    retry.hidden = true;
    retry.innerHTML = '<button type="button" class="btn btn-ghost">' + ICON.restart + '<span>' + esc(T.tryAgain) + '</span></button>';
    (explain || feedback).insertAdjacentElement('afterend', retry);

    var buttons = opts.map(function (li, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-opt';
      b.innerHTML = '<span class="letter" aria-hidden="true">' + letters[i] + '</span><span class="opt-text">' + li.innerHTML + '</span>';
      if (li.hasAttribute('data-correct')) b.setAttribute('data-correct', '');
      li.innerHTML = '';
      li.appendChild(b);
      return b;
    });

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var ok = b.hasAttribute('data-correct');
        buttons.forEach(function (o) {
          o.disabled = true;
          if (o.hasAttribute('data-correct')) o.classList.add('is-correct');
          else if (o === b) o.classList.add('is-wrong');
          else o.classList.add('is-dim');
        });
        feedback.className = 'q-feedback ' + (ok ? 'ok' : 'bad');
        feedback.innerHTML = (ok ? ICON.check : ICON.cross) + '<span>' + esc(ok ? T.correct : T.incorrect) + '</span>';
        feedback.hidden = false;
        if (explain) explain.hidden = false;
        retry.hidden = false;
      });
    });

    retry.querySelector('button').addEventListener('click', function () {
      buttons.forEach(function (o) { o.disabled = false; o.classList.remove('is-correct', 'is-wrong', 'is-dim'); });
      feedback.hidden = true;
      if (explain) explain.hidden = true;
      retry.hidden = true;
      buttons[0].focus();
    });
  }

  /* ------------------------------------------------------------------
     7. SĄVOKŲ IŠŠOKANTYS LANGELIAI
     <button type="button" class="term" data-def="Apibrėžimas">sąvoka</button>
     ------------------------------------------------------------------ */
  var pop = null, popOwner = null;

  function closePop() {
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    if (popOwner) popOwner.setAttribute('aria-expanded', 'false');
    popOwner = null;
  }

  function openPop(term) {
    if (!pop) {
      pop = document.createElement('div');
      pop.className = 'popover';
      pop.id = 'term-popover';
      pop.setAttribute('role', 'tooltip');
      pop.hidden = true;
      document.body.appendChild(pop);
    }
    if (popOwner === term && !pop.hidden) { closePop(); return; }
    closePop();
    pop.innerHTML = '<span class="pop-term">' + esc(term.getAttribute('data-term') || term.textContent) + '</span>' +
      '<span>' + term.getAttribute('data-def') + '</span>';
    renderMath(pop);
    pop.hidden = false;
    popOwner = term;
    term.setAttribute('aria-expanded', 'true');
    term.setAttribute('aria-describedby', 'term-popover');

    var r = term.getClientRects()[0] || term.getBoundingClientRect();
    var w = pop.offsetWidth, h = pop.offsetHeight;
    var vw = document.documentElement.clientWidth;
    var center = r.left + r.width / 2;
    var left = Math.max(16, Math.min(center - w / 2, vw - w - 16));
    var above = (r.bottom + h + 12 > window.innerHeight) && (r.top - h - 12 > 0);
    var top = above ? r.top - h - 10 : r.bottom + 10;
    pop.classList.toggle('is-above', above);
    pop.style.left = (left + window.scrollX) + 'px';
    pop.style.top = (top + window.scrollY) + 'px';
    pop.style.setProperty('--arrow-x', Math.max(14, Math.min(center - left, w - 14)) + 'px');
  }

  function initTerms() {
    var terms = $all('.term');
    if (!terms.length) return;
    terms.forEach(function (t) {
      t.setAttribute('aria-expanded', 'false');
      t.addEventListener('click', function (e) { e.stopPropagation(); openPop(t); });
    });
    document.addEventListener('click', function (e) { if (pop && !pop.contains(e.target)) closePop(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = popOwner; closePop(); if (o) o.focus(); } });
    window.addEventListener('resize', closePop);
  }

  /* ------------------------------------------------------------------
     8. INTERAKTYVUS TIESĖS BRĖŽINYS  (<div data-widget="line-explorer">)
     ------------------------------------------------------------------ */
  function fmtNum(v) {
    var s = (Math.round(v * 10) / 10).toString();
    return T.decimal === ',' ? s.replace('.', ',') : s;
  }
  function texNum(v) {
    var s = (Math.round(v * 10) / 10).toString();
    return T.decimal === ',' ? s.replace('.', '{,}') : s;
  }

  /* ------------------------------------------------------------------
     8a. PAKLAUSOS IR PASIŪLOS GRAFIKAS
     <div data-widget="market-chart" data-a="-0.04" data-b="560" data-c="0.06" data-d="160"
          data-xmax="7000" data-ymax="600" data-numeric="1"></div>
     Paklausa p = ax + b, pasiūla p = cx + d. data-numeric="0" – be skaičių (p_e, x_e).
     ------------------------------------------------------------------ */
  function clean(v) { return Number(Number(v).toPrecision(10)); }
  function decStr(v) { var s = String(clean(v)); return T.decimal === ',' ? s.replace('.', ',') : s; }
  function decTex(v) { var s = String(clean(v)); return T.decimal === ',' ? s.replace('.', '{,}') : s; }
  function lineTex(m, k) {
    var t = 'p = ' + (m < 0 ? '-' : '') + decTex(Math.abs(m)) + 'x';
    if (k !== 0) t += (k < 0 ? ' - ' : ' + ') + decTex(Math.abs(k));
    return t;
  }

  function initMarketChart(box) {
    var a = +box.getAttribute('data-a'), b = +box.getAttribute('data-b');
    var c = +box.getAttribute('data-c'), d = +box.getAttribute('data-d');
    var xmax = +box.getAttribute('data-xmax'), ymax = +box.getAttribute('data-ymax');
    var numeric = box.getAttribute('data-numeric') === '1';
    var xe = clean((b - d) / (c - a)), pe = clean(a * xe + b);
    var L = 56, B = 206, W = 262, H = 180;
    function X(q) { return +(L + q / xmax * W).toFixed(1); }
    function Y(p) { return +(B - p / ymax * H).toFixed(1); }
    var qd = Math.min(xmax, -b / a), qs = Math.min(xmax, (ymax - d) / c);
    var ex = X(xe), ey = Y(pe);
    var sub = function (base, s) { return '<tspan class="i">' + base + '</tspan><tspan class="i" font-size="10" dy="4">' + s + '</tspan>'; };

    var yTicks = numeric ? [b, pe, d] : [pe];
    var ticks = '';
    var used = [];
    yTicks.forEach(function (v) {
      var y = Y(v);
      if (used.some(function (u) { return Math.abs(u - y) < 13; })) return;
      used.push(y);
      ticks += '<line class="ax" x1="' + (L - 4) + '" y1="' + y + '" x2="' + L + '" y2="' + y + '"/>' +
        '<text class="muted" x="' + (L - 7) + '" y="' + (y + 4) + '" text-anchor="end">' +
        (numeric ? decStr(v) : sub('p', 'e')) + '</text>';
    });
    ticks += '<text class="muted" x="' + ex + '" y="' + (B + 17) + '" text-anchor="middle">' +
      (numeric ? decStr(xe) : sub('x', 'e')) + '</text>';

    var svg =
      '<svg viewBox="0 0 340 250" role="img" aria-label="' + esc(T.marketChart) +
        (numeric ? ' (' + decStr(xe) + '; ' + decStr(pe) + ')' : '') + '">' +
      '<line class="guide" x1="' + ex + '" y1="' + ey + '" x2="' + ex + '" y2="' + B + '"/>' +
      '<line class="guide" x1="' + L + '" y1="' + ey + '" x2="' + ex + '" y2="' + ey + '"/>' +
      '<line class="ax" x1="' + (L - 8) + '" y1="' + B + '" x2="' + (L + W + 10) + '" y2="' + B + '"/>' +
      '<line class="ax" x1="' + L + '" y1="' + (B + 8) + '" x2="' + L + '" y2="18"/>' +
      '<path class="ah" d="M' + (L + W + 18) + ' ' + B + 'L' + (L + W + 9) + ' ' + (B - 4.5) + 'L' + (L + W + 9) + ' ' + (B + 4.5) + 'Z"/>' +
      '<path class="ah" d="M' + L + ' 10L' + (L - 4.5) + ' 19L' + (L + 4.5) + ' 19Z"/>' +
      '<text x="2" y="12" style="font-size:12px"><tspan class="i">p</tspan>, ' + esc(T.unitEur) + '</text>' +
      '<text x="336" y="246" text-anchor="end"><tspan class="i">x</tspan>, ' + esc(T.unitQty) + '</text>' +
      '<text class="muted" x="' + (L - 7) + '" y="' + (B + 15) + '" text-anchor="end">0</text>' +
      ticks +
      '<line class="ln" x1="' + X(0) + '" y1="' + Y(b) + '" x2="' + X(qd) + '" y2="' + Y(a * qd + b) + '"/>' +
      '<line class="ln2" x1="' + X(0) + '" y1="' + Y(d) + '" x2="' + X(qs) + '" y2="' + Y(c * qs + d) + '"/>' +
      '<text class="acc b" x="' + (X(qd) + 5) + '" y="' + (Y(a * qd + b) + 5) + '">D</text>' +
      '<text class="c2 b" x="' + (X(qs) + 5) + '" y="' + (Y(c * qs + d) + 5) + '">S</text>' +
      '<circle class="pt-hi" cx="' + ex + '" cy="' + ey + '" r="6"/>' +
      '<text class="exam b" x="' + ex + '" y="' + (ey - 12) + '" text-anchor="middle">E</text>' +
      '</svg>';

    var legend = '<ul class="chart-legend">' +
      '<li><span class="sw"></span><span>' + esc(T.demand) + (numeric ? ': <span class="js-tex" data-tex="' + esc(lineTex(a, b)) + '"></span>' : '') + '</span></li>' +
      '<li><span class="sw sw-s"></span><span>' + esc(T.supply) + (numeric ? ': <span class="js-tex" data-tex="' + esc(lineTex(c, d)) + '"></span>' : '') + '</span></li>' +
      '<li><span class="sw sw-e"></span><span>' + esc(T.eqPoint) + (numeric ? ': <span class="js-tex" data-tex="(' + decTex(xe) + ';\\,' + decTex(pe) + ')"></span>' : '') + '</span></li>' +
      '</ul>';

    box.classList.add('fig', 'market-chart');
    box.innerHTML = svg + legend;
    $all('.js-tex', box).forEach(function (el) { renderInline(el, el.getAttribute('data-tex')); });
  }

  /* ------------------------------------------------------------------
     8b. LŪŽIO TAŠKO GRAFIKAS (pajamos R ir bendrosios sąnaudos TC)
     <div data-widget="breakeven-chart" data-p="19" data-v="7" data-f="21600"
          data-xmax="3000" data-ymax="60000" data-numeric="1"></div>
     R(x) = p·x, TC(x) = F + V·x. data-numeric="0" – vietoj skaičių F ir x_L.
     ------------------------------------------------------------------ */
  function initBreakEvenChart(box) {
    var p = +box.getAttribute('data-p'), V = +box.getAttribute('data-v'), F = +box.getAttribute('data-f');
    var xmax = +box.getAttribute('data-xmax'), ymax = +box.getAttribute('data-ymax');
    var numeric = box.getAttribute('data-numeric') === '1';
    var xl = clean(F / (p - V)), yl = clean(p * xl);
    var L = 56, B = 206, W = 250, H = 180;
    function X(q) { return +(L + q / xmax * W).toFixed(1); }
    function Y(v) { return +(B - v / ymax * H).toFixed(1); }
    var qr = Math.min(xmax, ymax / p), qc = Math.min(xmax, (ymax - F) / V);
    var lx = X(xl), ly = Y(yl), letter = T.beLetter;
    var sub = function (base, s) { return '<tspan class="i">' + base + '</tspan><tspan class="i" font-size="10" dy="4">' + s + '</tspan>'; };
    var qe = Math.min(qr, qc);

    var svg =
      '<svg viewBox="0 0 340 250" role="img" aria-label="' + esc(T.beChart) +
        (numeric ? ' (' + decStr(xl) + ')' : '') + '">' +
      // nuostolio ir pelno sritys
      '<path class="zone-loss" d="M' + X(0) + ' ' + Y(0) + 'L' + X(0) + ' ' + Y(F) + 'L' + lx + ' ' + ly + 'Z"/>' +
      '<path class="zone-profit" d="M' + lx + ' ' + ly + 'L' + X(qe) + ' ' + Y(p * qe) + 'L' + X(qe) + ' ' + Y(F + V * qe) + 'Z"/>' +
      '<line class="guide" x1="' + lx + '" y1="' + ly + '" x2="' + lx + '" y2="' + B + '"/>' +
      '<line class="ax" x1="' + (L - 8) + '" y1="' + B + '" x2="' + (L + W + 10) + '" y2="' + B + '"/>' +
      '<line class="ax" x1="' + L + '" y1="' + (B + 8) + '" x2="' + L + '" y2="18"/>' +
      '<path class="ah" d="M' + (L + W + 18) + ' ' + B + 'L' + (L + W + 9) + ' ' + (B - 4.5) + 'L' + (L + W + 9) + ' ' + (B + 4.5) + 'Z"/>' +
      '<path class="ah" d="M' + L + ' 10L' + (L - 4.5) + ' 19L' + (L + 4.5) + ' 19Z"/>' +
      '<text x="2" y="12" style="font-size:12px">' + esc(T.unitEur) + '</text>' +
      '<text x="336" y="246" text-anchor="end"><tspan class="i">x</tspan>, ' + esc(T.unitQty) + '</text>' +
      '<text class="muted" x="' + (L - 7) + '" y="' + (B + 15) + '" text-anchor="end">0</text>' +
      '<line class="ax" x1="' + (L - 4) + '" y1="' + Y(F) + '" x2="' + L + '" y2="' + Y(F) + '"/>' +
      '<text class="muted" x="' + (L - 7) + '" y="' + (Y(F) + 4) + '" text-anchor="end">' +
        (numeric ? decStr(F) : '<tspan class="i">F</tspan>') + '</text>' +
      '<text class="muted" x="' + lx + '" y="' + (B + 17) + '" text-anchor="middle">' +
        (numeric ? decStr(xl) : sub('x', letter)) + '</text>' +
      '<line class="ln" x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(qr) + '" y2="' + Y(p * qr) + '"/>' +
      '<line class="ln2" x1="' + X(0) + '" y1="' + Y(F) + '" x2="' + X(qc) + '" y2="' + Y(F + V * qc) + '"/>' +
      '<text class="acc b" x="' + (X(qr) + 5) + '" y="' + (Y(p * qr) + 5) + '">R</text>' +
      '<text class="c2 b" x="' + (X(qc) + 5) + '" y="' + (Y(F + V * qc) + 5) + '">TC</text>' +
      '<circle class="pt-hi" cx="' + lx + '" cy="' + ly + '" r="6"/>' +
      '<text class="exam b" x="' + (lx - 10) + '" y="' + (ly - 8) + '" text-anchor="end">' + letter + '</text>' +
      '</svg>';

    var rTex = 'R(x) = ' + decTex(p) + 'x';
    var cTex = 'TC(x) = ' + decTex(F) + ' + ' + decTex(V) + 'x';
    var legend = '<ul class="chart-legend">' +
      '<li><span class="sw"></span><span>' + esc(T.revenue) + (numeric ? ': <span class="js-tex" data-tex="' + esc(rTex) + '"></span>' : '') + '</span></li>' +
      '<li><span class="sw sw-s"></span><span>' + esc(T.cost) + (numeric ? ': <span class="js-tex" data-tex="' + esc(cTex) + '"></span>' : '') + '</span></li>' +
      '<li><span class="sw sw-e"></span><span>' + esc(T.bePoint) + (numeric ? ': <span class="js-tex" data-tex="x_' + letter + ' = ' + decTex(xl) + '"></span>' : '') + '</span></li>' +
      '<li><span class="sw sw-zone sw-loss"></span><span>' + esc(T.lossZone) + ' <span class="js-tex" data-tex="(x &lt; x_' + letter + ')"></span></span></li>' +
      '<li><span class="sw sw-zone sw-profit"></span><span>' + esc(T.profitZone) + ' <span class="js-tex" data-tex="(x &gt; x_' + letter + ')"></span></span></li>' +
      '</ul>';

    box.classList.add('fig', 'market-chart');
    box.innerHTML = svg + legend;
    $all('.js-tex', box).forEach(function (el) { renderInline(el, el.getAttribute('data-tex')); });
  }

  /* Gamybos priemonių pasirinkimo grafikas.
     data-lines="a:0:230|b:70000:90|c:250000:10" – būdo pavadinimas : F : V (TC = F + V·x).
     Žemiausiai esanti tiesė (mažiausios sąnaudos) paryškinama, jos lūžio taškai pažymimi,
     po x ašimi rodoma juosta „pigiausias būdas“. data-annotate="1" – privalomų grafiko elementų žymos 1–4. */
  function initMeansChart(box) {
    var lines = box.getAttribute('data-lines').split('|').map(function (t, i) {
      var a = t.split(':');
      return { name: a[0], F: +a[1], V: +a[2], i: i };
    });
    var xmax = +box.getAttribute('data-xmax'), ymax = +box.getAttribute('data-ymax');
    var xstep = +box.getAttribute('data-xstep') || 0, ystep = +box.getAttribute('data-ystep') || 0;
    var numeric = box.getAttribute('data-numeric') !== '0';
    var annotate = box.getAttribute('data-annotate') === '1';
    var L = 58, B = 206, W = 250, H = 180, TOP = B - H;
    function X(q) { return +(L + q / xmax * W).toFixed(1); }
    function Y(v) { return +(B - v / ymax * H).toFixed(1); }
    function tc(l, x) { return l.F + l.V * x; }
    var cls = ['ln', 'ln2', 'ln3'], tcls = ['c1', 'c2', 'c3'], sw = ['', ' sw-s', ' sw-3'];
    function texName(n) { return /^[IVX]+$/.test(n) ? '\\mathrm{' + n + '}' : n; }
    function subName(n) {
      return 'TC<tspan font-size="10" dy="4">' + esc(n) + '</tspan>';
    }

    // Žemiausiai esanti tiesė: kurios tiesės sąnaudos mažiausios kiekviename intervale
    function lowest(x) {
      var best = lines[0];
      lines.forEach(function (l) { if (tc(l, x) < tc(best, x) - 1e-9) best = l; });
      return best;
    }
    var segs = [], N = 2000, cur = lowest(0), start = 0;
    for (var k = 1; k <= N; k++) {
      var xx = xmax * k / N, nb = lowest(xx);
      if (nb !== cur) {
        var xs = clean((nb.F - cur.F) / (cur.V - nb.V));
        segs.push({ l: cur, a: start, b: xs });
        cur = nb; start = xs;
      }
    }
    segs.push({ l: cur, a: start, b: xmax });
    var bps = segs.slice(1).map(function (sg) { return { x: sg.a, y: clean(tc(sg.l, sg.a)) }; });

    var g = '';
    // tinklelis ir padalos (vienetinė atkarpa)
    if (numeric && xstep) for (var gx = xstep; gx <= xmax + 1e-9; gx += xstep)
      g += '<line class="grid" x1="' + X(gx) + '" y1="' + TOP + '" x2="' + X(gx) + '" y2="' + B + '"/>' +
           '<line class="ax" x1="' + X(gx) + '" y1="' + B + '" x2="' + X(gx) + '" y2="' + (B + 4) + '"/>';
    if (numeric && ystep) for (var gy = ystep; gy <= ymax + 1e-9; gy += ystep)
      g += '<line class="grid" x1="' + L + '" y1="' + Y(gy) + '" x2="' + (L + W) + '" y2="' + Y(gy) + '"/>' +
           '<line class="ax" x1="' + (L - 4) + '" y1="' + Y(gy) + '" x2="' + L + '" y2="' + Y(gy) + '"/>' +
           '<text class="muted" style="font-size:11px" x="' + (L - 7) + '" y="' + (Y(gy) + 4) + '" text-anchor="end">' + decStr(gy) + '</text>';

    // mažiausių sąnaudų laužtė
    var env = segs.map(function (sg) { return X(sg.a) + ',' + Y(tc(sg.l, sg.a)) + ' ' + X(sg.b) + ',' + Y(tc(sg.l, sg.b)); }).join(' ');
    g += '<polyline class="env" points="' + env + '"/>';

    // susikirtimo taškų pagalbinės linijos
    bps.forEach(function (p) {
      g += '<line class="guide" x1="' + X(p.x) + '" y1="' + Y(p.y) + '" x2="' + X(p.x) + '" y2="' + B + '"/>';
    });

    // ašys
    g += '<line class="ax" x1="' + (L - 8) + '" y1="' + B + '" x2="' + (L + W + 10) + '" y2="' + B + '"/>' +
         '<line class="ax" x1="' + L + '" y1="' + (B + 8) + '" x2="' + L + '" y2="18"/>' +
         '<path class="ah" d="M' + (L + W + 18) + ' ' + B + 'L' + (L + W + 9) + ' ' + (B - 4.5) + 'L' + (L + W + 9) + ' ' + (B + 4.5) + 'Z"/>' +
         '<path class="ah" d="M' + L + ' 10L' + (L - 4.5) + ' 19L' + (L + 4.5) + ' 19Z"/>' +
         '<text x="' + (L + 9) + '" y="16" style="font-size:12px"><tspan class="i">TC</tspan>, ' + esc(T.unitEur) + '</text>' +
         '<text x="336" y="262" text-anchor="end" style="font-size:12px"><tspan class="i">x</tspan>, ' + esc(T.unitQty) + '</text>' +
         '<text class="muted" x="' + (L - 7) + '" y="' + (B + 15) + '" text-anchor="end">0</text>';

    // x ašies užrašai: susikirtimo taškų kiekiai paryškinti, artimi įprasti užrašai praleidžiami
    if (numeric) {
      // pirmiausia susikirtimo taškų kiekiai, tada įprasti užrašai, kurie su jais nepersidengia
      var placed = [{ a: L - 16, b: L - 2 }];
      var span = function (x, str) { var w = str.length * 7 + 4; return { a: x - w / 2, b: x + w / 2 }; };
      var free = function (sp) { return placed.every(function (o) { return sp.b < o.a || sp.a > o.b; }); };
      bps.forEach(function (p) {
        var str = decStr(p.x); placed.push(span(X(p.x), str));
        g += '<text class="exam" style="font-size:11px;font-weight:700" x="' + X(p.x) + '" y="' + (B + 15) + '" text-anchor="middle">' + str + '</text>';
      });
      if (xstep) for (var lx = xstep; lx <= xmax + 1e-9; lx += xstep) {
        var str2 = decStr(clean(lx)), sp2 = span(X(lx), str2);
        if (free(sp2)) {
          placed.push(sp2);
          g += '<text class="muted" style="font-size:11px" x="' + X(lx) + '" y="' + (B + 15) + '" text-anchor="middle">' + str2 + '</text>';
        }
      }
    }

    // juosta „pigiausias būdas“
    var sy = B + 22;
    g += '<text class="muted" style="font-size:10px" x="' + (L - 6) + '" y="' + (sy + 10) + '" text-anchor="end">' + esc(T.cheapest) + '</text>';
    segs.forEach(function (sg) {
      var x1 = X(sg.a) + (sg.a > 0 ? 1 : 0), x2 = X(sg.b) - (sg.b < xmax ? 1 : 0);
      g += '<rect class="strip s' + (sg.l.i + 1) + '" x="' + x1 + '" y="' + sy + '" width="' + Math.max(0, x2 - x1).toFixed(1) + '" height="14" rx="3"/>';
      if (x2 - x1 > 16) g += '<text style="font-size:11px;font-weight:700" x="' + ((x1 + x2) / 2).toFixed(1) + '" y="' + (sy + 11) + '" text-anchor="middle">' + esc(sg.l.name) + '</text>';
    });

    // tiesės ir jų pavadinimai
    var labs = [];
    lines.forEach(function (l) {
      var xe = xmax, ye = tc(l, xmax), top = false;
      if (ye > ymax) { xe = (ymax - l.F) / l.V; ye = ymax; top = true; }
      g += '<line class="' + cls[l.i] + '" x1="' + X(0) + '" y1="' + Y(l.F) + '" x2="' + X(xe) + '" y2="' + Y(ye) + '"/>';
      labs.push({ l: l, x: X(xe) + (top ? 4 : 5), y: Y(ye) + (top ? 13 : 4), top: top });
    });
    var side = labs.filter(function (o) { return !o.top; }).sort(function (a, b) { return a.y - b.y; });
    for (var s2 = 1; s2 < side.length; s2++) if (side[s2].y - side[s2 - 1].y < 13) side[s2].y = side[s2 - 1].y + 13;
    labs.forEach(function (o) {
      g += '<text class="' + tcls[o.l.i] + ' b" x="' + o.x + '" y="' + o.y + '">' + subName(o.l.name) + '</text>';
    });

    // susikirtimo taškai
    bps.forEach(function (p) { g += '<circle class="pt-hi" cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="5.5"/>'; });

    // privalomų elementų žymos
    if (annotate) {
      var badge = function (n, x, y) {
        return '<g class="badge"><circle cx="' + x + '" cy="' + y + '" r="7.5"/><text x="' + x + '" y="' + (y + 3.6) + '" text-anchor="middle">' + n + '</text></g>';
      };
      var hi = labs.slice().sort(function (a, b) { return a.y - b.y; })[0];
      if (xstep) g += '<line class="leg" style="stroke-width:3.5" x1="' + L + '" y1="' + B + '" x2="' + X(xstep) + '" y2="' + B + '"/>';
      if (ystep) g += '<line class="leg" style="stroke-width:3.5" x1="' + L + '" y1="' + B + '" x2="' + L + '" y2="' + Y(ystep) + '"/>';
      g += badge(1, L + 66, 12) + badge(1, 276, 258) +
           badge(2, L - 24, B + 11) +
           (xstep ? badge(3, ((L + X(xstep)) / 2).toFixed(1), B + 11) : '') +
           badge(4, (hi.x + 9).toFixed(1), hi.y - 17 < 8 ? hi.y + 13 : hi.y - 17);
    }

    var svg = '<svg viewBox="0 0 340 268" role="img" aria-label="' + esc(T.meansChart) + '">' + g + '</svg>';

    var legend = '<ul class="chart-legend">';
    lines.forEach(function (l) {
      var f = l.F ? decTex(l.F) + ' + ' + decTex(l.V) + 'x' : decTex(l.V) + 'x';
      var tex = 'TC_{' + texName(l.name) + '}' + (numeric ? '(x) = ' + f : '');
      legend += '<li><span class="sw' + sw[l.i] + '"></span><span class="js-tex" data-tex="' + esc(tex) + '"></span></li>';
    });
    legend += '<li><span class="sw sw-env"></span><span>' + esc(T.lowestCost) + '</span></li>' +
      '<li><span class="sw sw-e"></span><span>' + esc(T.crossPoint) + '</span></li></ul>';

    box.classList.add('fig', 'market-chart');
    box.innerHTML = svg + legend;
    $all('.js-tex', box).forEach(function (el) { renderInline(el, el.getAttribute('data-tex')); });
  }

  /* Statiniai užrašai, kurių tekstas imamas iš UI žodyno: <tspan data-i18n="unitYears">metai</tspan> */
  function fillI18n() {
    $all('[data-i18n]').forEach(function (el) {
      var v = T[el.getAttribute('data-i18n')];
      if (typeof v === 'string') el.textContent = v;
    });
  }

  function initLineExplorer(box) {
    var S = 26, O = 156, N = 5; // mastelis, centras, ašių ribos ±5
    var grid = '';
    for (var i = -N; i <= N; i++) {
      if (i === 0) continue;
      grid += '<line class="grid" x1="' + (O + i * S) + '" y1="' + (O - N * S - 6) + '" x2="' + (O + i * S) + '" y2="' + (O + N * S + 6) + '"/>';
      grid += '<line class="grid" x1="' + (O - N * S - 6) + '" y1="' + (O + i * S) + '" x2="' + (O + N * S + 6) + '" y2="' + (O + i * S) + '"/>';
    }
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 6px">' + esc(T.tryItHint) + '</p>' +
      '<div class="tryit-eq" aria-live="polite"></div>' +
      '<svg class="plot" viewBox="0 0 312 312" role="img" aria-label="y = mx + b">' +
        '<defs><clipPath id="le-clip"><rect x="' + (O - N * S - 6) + '" y="' + (O - N * S - 6) + '" width="' + (2 * N * S + 12) + '" height="' + (2 * N * S + 12) + '"/></clipPath></defs>' + grid +
        '<line class="ax" x1="4" y1="' + O + '" x2="302" y2="' + O + '"/>' +
        '<line class="ax" x1="' + O + '" y1="10" x2="' + O + '" y2="308"/>' +
        '<path class="ah" d="M310 ' + O + 'L301 ' + (O - 4.5) + 'L301 ' + (O + 4.5) + 'Z"/>' +
        '<path class="ah" d="M' + O + ' 2L' + (O - 4.5) + ' 11L' + (O + 4.5) + ' 11Z"/>' +
        '<text class="m" x="296" y="' + (O - 8) + '">x</text>' +
        '<text class="m" x="' + (O + 8) + '" y="16">y</text>' +
        '<line class="ln js-line" clip-path="url(#le-clip)" x1="0" y1="0" x2="0" y2="0"/>' +
        '<circle class="pt-hi js-b" r="6" cx="' + O + '" cy="' + O + '"/>' +
      '</svg>' +
      '<div class="ctrl"><label for="le-m" class="m-lab"></label><input id="le-m" type="range" min="-3" max="3" step="0.5" value="1"><output for="le-m"></output></div>' +
      '<div class="ctrl"><label for="le-b" class="b-lab"></label><input id="le-b" type="range" min="-4" max="4" step="0.5" value="2"><output for="le-b"></output></div>' +
      '<p class="tryit-note js-note"></p>';

    var mIn = $('#le-m', box), bIn = $('#le-b', box);
    var mOut = $('output[for="le-m"]', box), bOut = $('output[for="le-b"]', box);
    var line = $('.js-line', box), dot = $('.js-b', box);
    var eq = $('.tryit-eq', box), note = $('.js-note', box);
    renderInline($('.m-lab', box), 'm');
    renderInline($('.b-lab', box), 'b');

    function draw() {
      var m = parseFloat(mIn.value), b = parseFloat(bIn.value);
      var x1 = -6, x2 = 6;
      line.setAttribute('x1', O + x1 * S); line.setAttribute('y1', O - (m * x1 + b) * S);
      line.setAttribute('x2', O + x2 * S); line.setAttribute('y2', O - (m * x2 + b) * S);
      dot.setAttribute('cy', O - b * S);
      mOut.textContent = fmtNum(m); bOut.textContent = fmtNum(b);
      var mx = m === 0 ? '' : (m === 1 ? 'x' : (m === -1 ? '-x' : texNum(m) + 'x'));
      var bb = b === 0 ? '' : ((mx ? (b > 0 ? ' + ' : ' - ') : (b < 0 ? '-' : '')) + texNum(Math.abs(b)));
      var tex = 'y = ' + ((mx + bb) || '0');
      renderInline(eq, tex);
      var slope = m > 0 ? T.slopeUp : (m < 0 ? T.slopeDown : T.slopeZero);
      note.textContent = slope + '. ' + T.intercept(fmtNum(b)) + '.';
    }
    mIn.addEventListener('input', draw);
    bIn.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     8b. IŠVESTINĖS IŠVEDIMO BRĖŽINYS  (<div data-widget="deriv-explorer">)
     Vartojimo išlaidų funkcija C(x) = 100 + 0,9x − 0,0001x²; taškas A(1000; 900), C'(1000) = 0,7.
     Slankikliu keičiamas Δx: kirstinė per A ir B(1000 + Δx; C(1000 + Δx)) artėja prie liestinės.
     ------------------------------------------------------------------ */
  function initDerivExplorer(box) {
    var f = function (x) { return 100 + 0.9 * x - 0.0001 * x * x; };
    var X0 = 1000, Y0 = f(X0), D0 = 0.7;            // A(1000; 900), C'(1000) = 0,7
    var SX = 0.065, SY = 0.115, OX = 44, OY = 308;
    var XMAX = 4300, YMAX = 2600, XMIN = -400, YMIN = -230;
    var X = function (x) { return OX + x * SX; }, Y = function (y) { return OY - y * SY; };
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var grid = '', ticks = '', i;
    for (i = 1000; i <= 4000; i += 1000) {
      grid += '<line class="grid" x1="' + r1(X(i)) + '" y1="' + r1(Y(YMAX)) + '" x2="' + r1(X(i)) + '" y2="' + r1(Y(YMIN)) + '"/>';
      ticks += '<text class="muted" x="' + r1(X(i)) + '" y="' + (OY + 16) + '" text-anchor="middle">' + i + '</text>';
    }
    for (i = 500; i <= 2500; i += 500) {
      grid += '<line class="grid" x1="' + r1(X(XMIN)) + '" y1="' + r1(Y(i)) + '" x2="' + r1(X(XMAX)) + '" y2="' + r1(Y(i)) + '"/>';
      ticks += '<text class="muted" x="' + (OX - 6) + '" y="' + r1(Y(i) + 4) + '" text-anchor="end">' + i + '</text>';
    }
    var pts = [];
    for (var x = 0; x <= XMAX + 1e-9; x += 50) pts.push(r1(X(x)) + ' ' + r1(Y(f(x))));
    var W = r1(X(XMAX) + 14), H = r1(Y(YMIN) + 4);
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 6px">' + esc(T.derivHint) + '</p>' +
      '<div class="tryit-eq js-sec" aria-live="polite"></div>' +
      '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T.derivAria) + '">' +
        '<defs><clipPath id="de-clip"><rect x="' + r1(X(XMIN)) + '" y="' + r1(Y(YMAX)) + '" width="' + r1(X(XMAX) - X(XMIN)) + '" height="' + r1(Y(YMIN) - Y(YMAX)) + '"/></clipPath></defs>' +
        grid + ticks +
        '<line class="ax" x1="' + r1(X(XMIN)) + '" y1="' + OY + '" x2="' + (W - 6) + '" y2="' + OY + '"/>' +
        '<line class="ax" x1="' + OX + '" y1="' + H + '" x2="' + OX + '" y2="8"/>' +
        '<path class="ah" d="M' + W + ' ' + OY + 'L' + (W - 9) + ' ' + (OY - 4.5) + 'L' + (W - 9) + ' ' + (OY + 4.5) + 'Z"/>' +
        '<path class="ah" d="M' + OX + ' 0L' + (OX - 4.5) + ' 9L' + (OX + 4.5) + ' 9Z"/>' +
        '<text class="m" x="' + (W - 12) + '" y="' + (OY - 8) + '">x</text>' +
        '<text class="m" x="' + (OX + 8) + '" y="14">C</text>' +
        '<g clip-path="url(#de-clip)">' +
          '<path class="ln" d="M' + pts.join('L') + '"/>' +
          '<line class="ln2-dash js-tan"/>' +
          '<line class="ln3 js-secl"/>' +
        '</g>' +
        '<line class="guide js-dx"/><line class="guide js-dy"/>' +
        '<text class="m js-dxl" text-anchor="middle">Δx</text><text class="m js-dyl">Δy</text>' +

        '<circle class="pt js-b" r="5.5"/><text class="js-bl" style="font-weight:700">B</text>' +
        '<circle class="pt-hi" r="6" cx="' + r1(X(X0)) + '" cy="' + r1(Y(Y0)) + '"/>' +
        '<text x="' + r1(X(X0) - 16) + '" y="' + r1(Y(Y0) + 4) + '" style="font-weight:700">A</text>' +
      '</svg>' +
      '<ul class="chart-legend"><li><span class="sw" aria-hidden="true"></span><span class="js-fx"></span></li>' +
        '<li><span class="sw sw-3" aria-hidden="true"></span>' + esc(T.secant) + '</li>' +
        '<li><span class="sw sw-dash" aria-hidden="true"></span>' + esc(T.tangent) + '</li></ul>' +
      '<div class="ctrl"><label for="de-h" class="h-lab"></label><input id="de-h" type="range" min="0" max="2000" step="100" value="2000"><output for="de-h"></output></div>' +
      '<div class="tryit-eq js-tanv" style="font-size:1rem"></div>' +
      '<p class="tryit-note js-note"></p>';

    var hIn = $('#de-h', box), hOut = $('output[for="de-h"]', box);
    var el = function (c) { return $('.' + c, box); };
    var tan = el('js-tan'), sec = el('js-secl'), dx = el('js-dx'), dy = el('js-dy');
    var dxl = el('js-dxl'), dyl = el('js-dyl'), b = el('js-b'), bl = el('js-bl');
    var note = el('js-note');
    renderInline(el('js-fx'), 'C(x)');
    renderInline($('.h-lab', box), '\\Delta x');
    var dec = function (v, n) {
      var s = String(Number(v.toFixed(n)));
      return T.decimal === ',' ? s.replace('.', ',') : s;
    };
    var tex = function (v, n) { return (v < 0 ? '-' : '') + dec(Math.abs(v), n).replace(',', '{,}'); };
    var setLine = function (ln, m, x0, y0) {
      ln.setAttribute('x1', r1(X(XMIN))); ln.setAttribute('y1', r1(Y(y0 + m * (XMIN - x0))));
      ln.setAttribute('x2', r1(X(XMAX))); ln.setAttribute('y2', r1(Y(y0 + m * (XMAX - x0))));
    };
    var place = function (t, x, y) { t.setAttribute('x', r1(x)); t.setAttribute('y', r1(y)); };
    setLine(tan, D0, X0, Y0);
    el('js-tanv').innerHTML = esc(T.tanSlope) + ': <span class="js-tanm"></span>';
    renderInline(el('js-tanm'), "C'(1000) = " + tex(D0, 1));

    function draw() {
      var h = Math.round(parseFloat(hIn.value));
      hOut.textContent = String(h);
      var show = h !== 0;
      [sec, dx, dy, dxl, dyl, b, bl].forEach(function (e) { e.style.display = show ? '' : 'none'; });
      if (!show) {
        el('js-sec').innerHTML = '<span class="js-secm"></span>';
        renderInline(el('js-secm'), '\\Delta x = 0');
        note.textContent = T.derivZero;
        note.style.display = '';
        return;
      }
      var xb = X0 + h, yb = f(xb), d = yb - Y0, m = d / h;
      setLine(sec, m, X0, Y0);
      dx.setAttribute('x1', r1(X(X0))); dx.setAttribute('y1', r1(Y(Y0))); dx.setAttribute('x2', r1(X(xb))); dx.setAttribute('y2', r1(Y(Y0)));
      dy.setAttribute('x1', r1(X(xb))); dy.setAttribute('y1', r1(Y(Y0))); dy.setAttribute('x2', r1(X(xb))); dy.setAttribute('y2', r1(Y(yb)));
      b.setAttribute('cx', r1(X(xb))); b.setAttribute('cy', r1(Y(yb)));
      if (h * SX >= 30) place(bl, X(xb) - 17, Y(yb) - 9); else place(bl, X(xb) + 8, Y(yb) + 5);
      place(dxl, (X(X0) + X(xb)) / 2, Y(Y0) + 17);
      place(dyl, X(xb) + 6, Y(Y0 + d / 3) + 5);
      dxl.style.display = h * SX >= 34 ? '' : 'none';
      dyl.style.display = d * SY >= 30 ? '' : 'none';
      el('js-sec').innerHTML = '<span class="tryit-lab">' + esc(T.secSlope) + ':</span> <span class="js-secm"></span>';
      renderInline(el('js-secm'), '\\frac{\\Delta y}{\\Delta x} = \\frac{' + tex(d, 2) + '}{' + h + '} = ' + tex(m, 4));
      note.textContent = '';
      note.style.display = 'none';
    }
    hIn.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     8b2. ANTROSIOS IŠVESTINĖS BRĖŽINYS  (<div data-widget="second-deriv">)
     Pajamos R(x) = −0,1x³ + 1,5x² + 100 (tūkst. €), x – reklamos biudžetas (tūkst. €), 0 ≤ x ≤ 10;
     R'(x) = −0,3x² + 3x, R''(x) = −0,6x + 3.
     Kairioji ašis – R (100–160), dešinioji – R' ir R'' (−4–12); R = 100 atitinka 0.
     Mygtukais įjungiami ir išjungiami grafikai, slankikliu keičiamas x.
     ------------------------------------------------------------------ */
  var sdCount = 0;
  function initSecondDeriv(box) {
    var uid = 'sd' + (++sdCount);
    var F = [
      function (x) { return -0.1 * x * x * x + 1.5 * x * x + 100; },
      function (x) { return -0.3 * x * x + 3 * x; },
      function (x) { return -0.6 * x + 3; }
    ];
    var NAME = ['R', "R'", "R''"];
    var SVGN = ['R', 'R′', 'R″'];
    var CLS = ['c1', 'exam', 'c2'];
    var W = 400, H = 306, PL = 44, PR = 358, PT = 32, PB = 262;
    var X = function (x) { return PL + x * (PR - PL - 12) / 10; };
    var YR = function (v) { return PB - (v - 80) * (PB - PT) / 80; };
    var YD = function (d) { return YR(100 + 5 * d); };
    var Y = [YR, YD, YD];
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var minus = function (v) { return v < 0 ? '−' + (-v) : String(v); };
    var fn = function (k) { return '<tspan class="i">' + SVGN[k].charAt(0) + '</tspan>' + SVGN[k].slice(1) + '(<tspan class="i">x</tspan>)'; };
    var grid = '', ticks = '', i;
    for (i = 0; i <= 10; i++) {
      grid += '<line class="grid" x1="' + r1(X(i)) + '" y1="' + PT + '" x2="' + r1(X(i)) + '" y2="' + PB + '"/>';
      ticks += '<text class="muted" x="' + r1(X(i)) + '" y="' + (PB + 16) + '" text-anchor="middle">' + i + '</text>';
    }
    for (i = -4; i <= 12; i += 2) {
      grid += '<line class="grid" x1="' + PL + '" y1="' + r1(YD(i)) + '" x2="' + PR + '" y2="' + r1(YD(i)) + '"/>';
      ticks += '<text class="muted" x="' + (PR + 7) + '" y="' + r1(YD(i) + 4) + '">' + minus(i) + '</text>';
      if (i >= 0) ticks += '<text class="muted" x="' + (PL - 7) + '" y="' + r1(YD(i) + 4) + '" text-anchor="end">' + (100 + 5 * i) + '</text>';
    }
    var curves = '';
    for (var k = 0; k < 3; k++) {
      var pts = [];
      for (i = 0; i <= 100; i++) pts.push(r1(X(i / 10)) + ' ' + r1(Y[k](F[k](i / 10))));
      curves += '<g class="js-g' + k + '"><path class="sd-ln sd-' + k + '" d="M' + pts.join('L') + '"/></g>';
    }
    var lab = [
      [X(9.2), YR(F[0](9.2)) - 12],
      [X(5), YD(F[1](5)) - 11],
      [X(9.1), YD(F[2](9.1)) - 11]
    ];
    var labels = '';
    for (k = 0; k < 3; k++) {
      labels += '<text class="' + CLS[k] + ' m b js-l' + k + '" x="' + r1(lab[k][0]) + '" y="' + r1(lab[k][1]) + '" text-anchor="middle">' + fn(k) + '</text>';
    }
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 8px">' + esc(T.sdHint) + '</p>' +
      '<div class="sd-btns" role="group" aria-label="' + esc(T.sdGroup) + '">' +
        [0, 1, 2].map(function (k) {
          return '<button type="button" class="sd-btn sd-b' + k + '" data-k="' + k + '" aria-pressed="' + (k === 0) + '">' +
            '<span class="dot" aria-hidden="true"></span><span class="js-bt' + k + '"></span></button>';
        }).join('') +
      '</div>' +
      '<svg class="plot plot-wide" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T.sdAria) + '">' +
        grid +
        '<line class="ax" x1="' + PL + '" y1="' + PB + '" x2="' + PL + '" y2="' + PT + '"/>' +
        '<line class="ax" x1="' + PR + '" y1="' + PB + '" x2="' + PR + '" y2="' + PT + '"/>' +
        '<line class="ax sd-zero" x1="' + PL + '" y1="' + r1(YD(0)) + '" x2="' + PR + '" y2="' + r1(YD(0)) + '"/>' +
        ticks +
        '<text class="c1" x="' + (PL - 30) + '" y="' + (PT - 14) + '">' + fn(0) + ', ' + esc(T.sdUnit) + '</text>' +
        '<text x="' + (W - 6) + '" y="' + (PT - 14) + '" text-anchor="end"><tspan class="sd-t1">' + fn(1) + '</tspan>, <tspan class="sd-t2">' + fn(2) + '</tspan></text>' +
        '<text class="muted" x="' + r1((PL + PR) / 2) + '" y="' + (H - 4) + '" text-anchor="middle"><tspan class="i">x</tspan> – ' + esc(T.sdXAxis) + '</text>' +
        '<line class="guide js-gx" y1="' + PB + '" y2="' + PT + '"/>' +
        curves + labels +
        '<circle class="sd-pt sd-p0 js-p0" r="5.5"/><circle class="sd-pt sd-p1 js-p1" r="5.5"/><circle class="sd-pt sd-p2 js-p2" r="5.5"/>' +
      '</svg>' +
      '<div class="ctrl"><label for="' + uid + '-x" class="x-lab"></label><input id="' + uid + '-x" type="range" min="0" max="10" step="1" value="2"><output for="' + uid + '-x"></output></div>' +
      '<div class="sd-vals" aria-live="polite"></div>' +
      '<p class="tryit-note js-note"></p>';

    var el = function (c) { return $('.' + c, box); };
    var xIn = $('#' + uid + '-x', box), xOut = $('output[for="' + uid + '-x"]', box);
    var vals = $('.sd-vals', box), note = el('js-note'), gx = el('js-gx');
    var on = [true, false, false];
    renderInline($('.x-lab', box), 'x');
    for (k = 0; k < 3; k++) renderInline(el('js-bt' + k), NAME[k] + '(x)');
    var dec = function (v, n) {
      var s = String(Number(v.toFixed(n)));
      return T.decimal === ',' ? s.replace('.', ',') : s;
    };
    var tex = function (v) { return (v < 0 ? '-' : '') + dec(Math.abs(v), 1).replace(',', '{,}'); };

    function draw() {
      var x = Math.round(parseFloat(xIn.value));
      xOut.textContent = String(x);
      gx.setAttribute('x1', r1(X(x))); gx.setAttribute('x2', r1(X(x)));
      var html = '', any = false;
      for (var k = 0; k < 3; k++) {
        var disp = on[k] ? '' : 'none';
        el('js-g' + k).style.display = disp;
        el('js-l' + k).style.display = disp;
        var p = el('js-p' + k);
        p.style.display = disp;
        p.setAttribute('cx', r1(X(x))); p.setAttribute('cy', r1(Y[k](F[k](x))));
        if (on[k]) { any = true; html += '<span class="sd-val sd-v' + k + '"><span class="js-v' + k + '"></span></span>'; }
      }
      vals.innerHTML = any ? html : '<span class="sd-none">' + esc(T.sdNone) + '</span>';
      for (k = 0; k < 3; k++) {
        if (!on[k]) continue;
        var v = F[k](x);
        if (Math.abs(v) < 1e-9) v = 0;
        renderInline(el('js-v' + k), NAME[k] + '(' + x + ') = ' + tex(v));
      }
      var d2 = F[2](x);
      if (Math.abs(d2) < 1e-9) d2 = 0;
      var rel = d2 > 0 ? '> 0' : (d2 < 0 ? '< 0' : '= 0');
      note.innerHTML = '<span class="js-ns"></span>: ' + esc(d2 > 0 ? T.sdUp : (d2 < 0 ? T.sdDown : T.sdTop));
      renderInline(el('js-ns'), "R''(" + x + ') ' + rel);
    }
    $all('.sd-btn', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = +b.getAttribute('data-k');
        on[k] = !on[k];
        b.setAttribute('aria-pressed', String(on[k]));
        draw();
      });
    });
    xIn.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     8b3. DVIEJŲ KINTAMŲJŲ FUNKCIJOS PAVIRŠIUS  (<div data-widget="surface3d" data-mode="..." data-fns="sq lin xy">)
     Paviršius z = f(x; y) piešiamas drobėje (canvas): tinklelio langeliai
     rikiuojami pagal gylį (tolimesni piešiami pirmiau). Vilkimu arba mygtukais
     keičiamas žiūrėjimo kampas. Režimai:
       surface – taškas (x; y) ir paviršiaus aukštis virš jo z = f(x; y);
       levels  – plokštuma z = C, lygio linija paviršiuje ir jos projekcija,
                 dešinėje – lygio linijos xy plokštumoje (SVG);
       slice   – pjūvis y = y0 (arba x = x0), pjūvio kreivė ir jos liestinė,
                 kurios nuolydis lygus dalinei išvestinei.
     ------------------------------------------------------------------ */
  var sfCount = 0;
  /* Skaičius TeX formatu: iki 2 ženklų po kablelio, LT kablelis – {,} */
  function sfNum(v) {
    var s = String(Number((Math.abs(v) < 1e-9 ? 0 : v).toFixed(2)));
    return T.decimal === ',' ? s.replace('.', '{,}') : s;
  }
  function sfTxt(v) {
    var s = String(Number((Math.abs(v) < 1e-9 ? 0 : v).toFixed(2)));
    s = T.decimal === ',' ? s.replace('.', ',') : s;
    return s.charAt(0) === '-' ? '−' + s.slice(1) : s;
  }
  function sfPar(v) { return v < 0 ? '(' + sfNum(v) + ')' : sfNum(v); }
  /* Daugianaris iš narių [[koeficientas, 'x'], ...] */
  function sfPoly(terms) {
    var out = '';
    terms.forEach(function (t) {
      var c = t[0], v = t[1];
      if (Math.abs(c) < 1e-9) return;
      var a = Math.abs(c), body = v ? ((Math.abs(a - 1) < 1e-9 ? '' : sfNum(a)) + v) : sfNum(a);
      if (!out) out = (c < 0 ? '-' : '') + body;
      else out += (c < 0 ? ' - ' : ' + ') + body;
    });
    return out || '0';
  }
  var SURF = {
    sq: {
      tex: 'z = x^2 + y^2', f: function (x, y) { return x * x + y * y; },
      x: [-3, 3], y: [-3, 3], z: [0, 18], tk: [-3, -2, -1, 0, 1, 2, 3], tl: [-3, 0, 3], zt: [0, 9, 18],
      c: [1, 16, 1], c0: 4, lv: [1, 4, 9, 16], p0: [2, 1], s0: [1, 1], step: 0.5,
      fx: function (x) { return 2 * x; }, fy: function (x, y) { return 2 * y; }, fxT: '2x', fyT: '2y',
      val: function (a, b) { return sfPar(a) + '^2 + ' + sfPar(b) + '^2'; },
      dx: function (a) { return '2\\cdot ' + sfPar(a); }, dy: function (a, b) { return '2\\cdot ' + sfPar(b); },
      cutX: function (b) { return sfPoly([[1, 'x^2'], [b * b, '']]); },
      cutY: function (a) { return sfPoly([[a * a, ''], [1, 'y^2']]); },
      lvl: function (C) { return 'x^2 + y^2 = ' + sfNum(C); },
      lab: function (C) { var r = Math.sqrt(C); return r <= 3 ? [r * 0.62, r * 0.79] : null; }
    },
    lin: {
      tex: 'z = 4x + 2y', f: function (x, y) { return 4 * x + 2 * y; },
      x: [-2, 2], y: [-2, 2], z: [-12, 12], tk: [-2, -1, 0, 1, 2], tl: [-2, 0, 2], zt: [-12, 0, 12],
      c: [-8, 8, 1], c0: 4, lv: [-8, -4, 0, 4, 8], p0: [1, 1], s0: [0.5, 1], step: 0.5,
      fx: function () { return 4; }, fy: function () { return 2; }, fxT: '4', fyT: '2',
      val: function (a, b) { return '4\\cdot ' + sfPar(a) + ' + 2\\cdot ' + sfPar(b); },
      dx: function () { return '4'; }, dy: function () { return '2'; },
      cutX: function (b) { return sfPoly([[4, 'x'], [2 * b, '']]); },
      cutY: function (a) { return sfPoly([[4 * a, ''], [2, 'y']]); },
      lvl: function (C) { return '4x + 2y = ' + sfNum(C); },
      lab: function (C) { var x = (C - 2.4) / 4; return Math.abs(x) <= 1.75 ? [x, 1.2] : [(C + 2.4) / 4, -1.2]; }
    },
    xy: {
      tex: 'z = xy', f: function (x, y) { return x * y; },
      x: [0, 6], y: [0, 6], z: [0, 36], tk: [0, 1, 2, 3, 4, 5, 6], tl: [0, 3, 6], zt: [0, 18, 36],
      c: [1, 30, 1], c0: 9, lv: [4, 9, 16, 25], p0: [2, 3], s0: [2, 3], step: 0.5,
      fx: function (x, y) { return y; }, fy: function (x) { return x; }, fxT: 'y', fyT: 'x',
      val: function (a, b) { return sfPar(a) + '\\cdot ' + sfPar(b); },
      dx: function (a, b) { return sfPar(b); }, dy: function (a) { return sfPar(a); },
      cutX: function (b) { return sfPoly([[b, 'x']]); },
      cutY: function (a) { return sfPoly([[a, 'y']]); },
      lvl: function (C) { return 'xy = ' + sfNum(C); },
      lab: function (C) { var r = Math.sqrt(C); return r <= 6 ? [r, r] : null; }
    },
    /* 9 tema (režimas crit): vietinis maksimumas, vietinis minimumas, balno taškas; H = [A, B, C] */
    pk: {
      tex: 'z = 8 - x^2 - y^2', f: function (x, y) { return 8 - x * x - y * y; },
      x: [-2, 2], y: [-2, 2], z: [0, 8], tk: [-2, -1, 0, 1, 2], tl: [-2, 0, 2], zt: [0, 4, 8], p0: [1, 1], step: 0.5,
      fx: function (x) { return -2 * x; }, fy: function (x, y) { return -2 * y; }, fxT: '-2x', fyT: '-2y',
      dx: function (a) { return '-2\\cdot ' + sfPar(a); }, dy: function (a, b) { return '-2\\cdot ' + sfPar(b); },
      H: [-2, 0, -2]
    },
    mn: {
      tex: 'z = x^2 + y^2', f: function (x, y) { return x * x + y * y; },
      x: [-2, 2], y: [-2, 2], z: [0, 8], tk: [-2, -1, 0, 1, 2], tl: [-2, 0, 2], zt: [0, 4, 8], p0: [1, 1], step: 0.5,
      fx: function (x) { return 2 * x; }, fy: function (x, y) { return 2 * y; }, fxT: '2x', fyT: '2y',
      dx: function (a) { return '2\\cdot ' + sfPar(a); }, dy: function (a, b) { return '2\\cdot ' + sfPar(b); },
      H: [2, 0, 2]
    },
    sd: {
      tex: 'z = x^2 - y^2 + 4', f: function (x, y) { return x * x - y * y + 4; },
      x: [-2, 2], y: [-2, 2], z: [0, 8], tk: [-2, -1, 0, 1, 2], tl: [-2, 0, 2], zt: [0, 4, 8], p0: [1, 1], step: 0.5,
      fx: function (x) { return 2 * x; }, fy: function (x, y) { return -2 * y; }, fxT: '2x', fyT: '-2y',
      dx: function (a) { return '2\\cdot ' + sfPar(a); }, dy: function (a, b) { return '-2\\cdot ' + sfPar(b); },
      H: [2, 0, -2]
    }
  };
  /* Kobo-Daglaso funkcija z = 10x^α y^β (režimas cobb): z ašies mastelis ir
     lygio linijų aukščiai (vienodu žingsniu) parenkami pagal α ir β. */
  function sfNice(v) {
    var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), m = v / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  }
  function sfCobb(al, be) {
    var A = 10, X = 10, r = al + be, top = A * Math.pow(X, r), st = sfNice(top / 8), lv = [], c;
    var zT = st * Math.ceil(top / st - 1e-9), n = Math.round(zT / st);
    for (c = st; c < top * 0.97; c += st) lv.push(Math.round(c * 1e6) / 1e6);
    return {
      tex: 'z = 10x^{' + sfNum(al) + '}y^{' + sfNum(be) + '}',
      f: function (x, y) { return A * Math.pow(Math.max(x, 0), al) * Math.pow(Math.max(y, 0), be); },
      x: [0, X], y: [0, X], z: [0, zT], tk: [0, 2, 4, 6, 8, 10], tl: [0, 5, 10],
      zt: n % 2 === 0 ? [0, zT / 2, zT] : [0, zT], lv: lv,
      lab: function (C) { var t = Math.pow(C / A, 1 / r); return t <= X * 0.94 ? [t, t] : null; }
    };
  }
  function sfHex(c) {
    c = (c || '').trim();
    var m = /^#([0-9a-f]{6})$/i.exec(c);
    if (m) { var n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    m = /rgba?\(([^)]+)\)/.exec(c);
    if (m) { var p = m[1].split(',').map(parseFloat); return [p[0], p[1], p[2]]; }
    return [128, 128, 128];
  }
  function sfMix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function sfRgb(c, a) {
    return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (a == null ? 1 : a) + ')';
  }
  /* Kvadratų žygiavimas: lygio linijos atkarpos viename langelyje.
     v – reikšmės kampuose (f − C) tvarka (x0,y0), (x1,y0), (x1,y1), (x0,y1). */
  function sfCell(x0, y0, x1, y1, v) {
    var P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], pts = [];
    for (var k = 0; k < 4; k++) {
      var a = v[k], b = v[(k + 1) % 4];
      if ((a < 0 && b >= 0) || (a >= 0 && b < 0)) {
        var t = a / (a - b), p = P[k], q = P[(k + 1) % 4];
        pts.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    }
    if (pts.length === 2) return [[pts[0], pts[1]]];
    if (pts.length === 4) return [[pts[0], pts[1]], [pts[2], pts[3]]];
    return [];
  }
  function initSurface3d(box) {
    var uid = 'sf' + (++sfCount);
    var mode = box.getAttribute('data-mode') || 'surface', cobb = mode === 'cobb', crit = mode === 'crit';
    var keys = cobb ? [] : (box.getAttribute('data-fns') || 'sq lin xy').split(' ').filter(function (k) { return SURF[k]; });
    var key = box.getAttribute('data-fn') || keys[0];
    var az = -0.62, el = 0.52, dir = 'x';
    var S = {};
    function FF() { return cobb ? sfCobb(S.al, S.be) : SURF[key]; }
    function reset() {
      if (cobb) { S.al = 0.75; S.be = 0.25; return; }
      var F = SURF[key];
      S.a = mode === 'slice' ? F.s0[0] : F.p0[0];
      S.b = mode === 'slice' ? F.s0[1] : F.p0[1];
      S.C = F.c0;
    }
    var hint = cobb ? T.sfHintCobb : (mode === 'levels' ? T.sfHintLevels : (mode === 'slice' ? T.sfHintSlice : (crit ? T.sfHintCrit : T.sfHintSurface)));
    var rotIco = function (d) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        (d < 0 ? '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>' : '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/>') + '</svg>';
    };
    var sliders = cobb ? ['al', 'be'] : (mode === 'levels' ? ['C'] : ['a', 'b']);
    var twoP = cobb || mode === 'levels';
    box.classList.add('tryit', 'sf');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 8px">' + esc(hint) + '</p>' +
      (keys.length > 1 ? '<div class="sd-btns sf-fns" role="group" aria-label="' + esc(T.sfFnGroup) + '">' +
        keys.map(function (k) {
          return '<button type="button" class="sd-btn sf-fn" data-k="' + k + '" aria-pressed="' + (k === key) + '"><span class="js-ft"></span></button>';
        }).join('') + '</div>' : '') +
      (mode === 'slice' ? '<div class="sd-btns sf-dirs" role="group" aria-label="' + esc(T.sfDirGroup) + '">' +
        '<button type="button" class="sd-btn sd-b1 sf-dir" data-d="x" aria-pressed="true"><span class="dot" aria-hidden="true"></span>' + esc(T.sfByX) + '</button>' +
        '<button type="button" class="sd-btn sd-b1 sf-dir" data-d="y" aria-pressed="false"><span class="dot" aria-hidden="true"></span>' + esc(T.sfByY) + '</button></div>' : '') +
      '<div class="sf-panels ' + (twoP ? 'two' : 'one') + '">' +
        '<div class="sf-view"><canvas class="sf-cv" role="img"></canvas>' +
          '<div class="sf-rot"><button type="button" class="sf-rb" data-r="-1" aria-label="' + esc(T.sfRotL) + '">' + rotIco(-1) + '</button>' +
          '<button type="button" class="sf-rb" data-r="1" aria-label="' + esc(T.sfRotR) + '">' + rotIco(1) + '</button></div></div>' +
        (twoP ? '<div class="sf-map"></div>' : '') +
      '</div>' +
      (crit ? '<ul class="chart-legend"><li><span class="sw sw-3" aria-hidden="true"></span>' + esc(T.sfCritLx) + '</li>' +
        '<li><span class="sw sw-s" aria-hidden="true"></span>' + esc(T.sfCritLy) + '</li></ul>' : '') +
      sliders.map(function (s) {
        return '<div class="ctrl"><label for="' + uid + '-' + s + '" class="js-l' + s + '"></label><input id="' + uid + '-' + s + '" type="range"><output for="' + uid + '-' + s + '"></output></div>';
      }).join('') +
      '<div class="sf-vals" aria-live="polite"></div>' +
      '<p class="tryit-note js-note"></p>';

    var cv = $('.sf-cv', box), view = $('.sf-view', box), map = $('.sf-map', box);
    var vals = $('.sf-vals', box), note = $('.js-note', box);
    var inp = {}, out = {};
    sliders.forEach(function (s) { inp[s] = $('#' + uid + '-' + s, box); out[s] = $('output[for="' + uid + '-' + s + '"]', box); });
    $all('.sf-fn', box).forEach(function (b) { renderInline($('.js-ft', b), SURF[b.getAttribute('data-k')].tex); });
    function labels() {
      if (cobb) { renderInline($('.js-lal', box), '\\alpha'); renderInline($('.js-lbe', box), '\\beta'); return; }
      if (mode === 'levels') { renderInline($('.js-lC', box), 'C'); return; }
      renderInline($('.js-la', box), (mode === 'slice' || crit) ? 'x_0' : 'x');
      renderInline($('.js-lb', box), (mode === 'slice' || crit) ? 'y_0' : 'y');
    }
    function setRanges() {
      if (cobb) {
        ['al', 'be'].forEach(function (s) { inp[s].min = 0.1; inp[s].max = 0.9; inp[s].step = 0.05; inp[s].value = S[s]; });
        return;
      }
      var F = SURF[key];
      if (mode === 'levels') {
        inp.C.min = F.c[0]; inp.C.max = F.c[1]; inp.C.step = F.c[2]; inp.C.value = S.C;
      } else {
        inp.a.min = F.x[0]; inp.a.max = F.x[1]; inp.a.step = F.step; inp.a.value = S.a;
        inp.b.min = F.y[0]; inp.b.max = F.y[1]; inp.b.step = F.step; inp.b.value = S.b;
      }
    }
    function colors() {
      var cs = getComputedStyle(box);
      var g = function (n) { return sfHex(cs.getPropertyValue(n)); };
      return { chart: g('--chart'), c2: g('--chart-2'), c3: g('--chart-3'), exam: g('--exam'), text: g('--text'),
        muted: g('--muted'), border: g('--border'), surf: g('--surface'), surf2: g('--surface-2') };
    }
    /* Tekstas su TeX intarpais: parts – eilutės arba {m: 'tex'} */
    function rich(el, parts) {
      el.innerHTML = parts.map(function (p, i) { return typeof p === 'string' ? esc(p) : '<span class="js-m' + i + '"></span>'; }).join('');
      parts.forEach(function (p, i) { if (typeof p !== 'string') renderInline($('.js-m' + i, el), p.m); });
    }

    /* ---------- 3D brėžinys ---------- */
    function draw3d() {
      var F = FF(), col = colors();
      var w = Math.max(220, Math.round(view.clientWidth || 320));
      var h = Math.round(w * (twoP ? 0.95 : 0.82));
      var dpr = window.devicePixelRatio || 1;
      cv.style.height = h + 'px';
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      var g = cv.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      var xm = (F.x[0] + F.x[1]) / 2, xh = (F.x[1] - F.x[0]) / 2;
      var ym = (F.y[0] + F.y[1]) / 2, yh = (F.y[1] - F.y[0]) / 2;
      var zm = (F.z[0] + F.z[1]) / 2, zh = (F.z[1] - F.z[0]) / 2, ZS = 0.8;
      var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
      var ext = 1.414 * se + ZS * ce;
      var sc = Math.min((w - 48) / 3, (h - 64) / (2 * ext));
      var cx = w / 2, cy = h / 2 + 4;
      function pr(x, y, z) {
        var X = (x - xm) / xh, Y = (y - ym) / yh, Z = (z - zm) / zh * ZS;
        var xr = X * ca - Y * sa, yr = X * sa + Y * ca;
        return [cx + sc * xr, cy - sc * (yr * se + Z * ce), yr * ce - Z * se];
      }
      function poly(pts, fill, stroke, lw) {
        g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
        for (var k = 1; k < pts.length; k++) g.lineTo(pts[k][0], pts[k][1]);
        g.closePath();
        if (fill) { g.fillStyle = fill; g.fill(); }
        if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); }
      }
      function seg(p, q, color, lw, dash) {
        g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]);
        g.strokeStyle = color; g.lineWidth = lw; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]);
      }
      function dot(p, r, fill, ring) {
        g.beginPath(); g.arc(p[0], p[1], r, 0, 2 * Math.PI);
        g.fillStyle = fill; g.fill();
        if (ring) { g.strokeStyle = ring; g.lineWidth = 2; g.stroke(); }
      }
      function label(p, txt, color, align, italic, bold) {
        g.font = italic ? 'italic 16px KaTeX_Math, "Times New Roman", serif' :
          (bold ? '600 ' : '') + '12.5px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
        g.fillStyle = color; g.textAlign = align || 'center'; g.textBaseline = 'middle';
        g.fillText(txt, p[0], p[1]);
      }
      var z0 = F.z[0], z1 = F.z[1];
      /* Grindys: tinklelis ir ašys */
      var corners = [[F.x[0], F.y[0]], [F.x[1], F.y[0]], [F.x[1], F.y[1]], [F.x[0], F.y[1]]].map(function (c) { return pr(c[0], c[1], z0); });
      poly(corners, sfRgb(col.surf2, 0.75), sfRgb(col.border, 1), 1);
      F.tk.forEach(function (t) {
        seg(pr(t, F.y[0], z0), pr(t, F.y[1], z0), sfRgb(col.border, 1), 1);
        seg(pr(F.x[0], t, z0), pr(F.x[1], t, z0), sfRgb(col.border, 1), 1);
      });
      var C3 = pr(xm, ym, z0);
      var yb = pr(xm, F.y[0], z0)[2] < pr(xm, F.y[1], z0)[2] ? F.y[0] : F.y[1];
      var xb = pr(F.x[0], ym, z0)[2] < pr(F.x[1], ym, z0)[2] ? F.x[0] : F.x[1];
      var out2 = function (p, d) {
        var vx = p[0] - C3[0], vy = p[1] - C3[1], L = Math.sqrt(vx * vx + vy * vy) || 1;
        return [p[0] + vx / L * d, p[1] + vy / L * d];
      };
      var axC = sfRgb(col.muted, 1);
      seg(pr(F.x[0], yb, z0), pr(F.x[1], yb, z0), axC, 1.6);
      seg(pr(xb, F.y[0], z0), pr(xb, F.y[1], z0), axC, 1.6);
      var xl = pr(xm, yb === F.y[0] ? yb - 0.42 * yh : yb + 0.42 * yh, z0);
      label(xl, 'x', sfRgb(col.text, 1), 'center', true, true);
      var yl = pr(xb === F.x[0] ? xb - 0.42 * xh : xb + 0.42 * xh, ym, z0);
      label(yl, 'y', sfRgb(col.text, 1), 'center', true, true);
      /* z ašis – kairiausiame kampe, išskyrus artimiausią */
      var cand = [[F.x[0], F.y[0]], [F.x[1], F.y[0]], [F.x[1], F.y[1]], [F.x[0], F.y[1]]].filter(function (c) {
        return !(c[0] === xb && c[1] === yb);
      });
      cand.sort(function (p, q) { return pr(p[0], p[1], z0)[0] - pr(q[0], q[1], z0)[0]; });
      var zc = cand[0], zA = pr(zc[0], zc[1], z0), zB = pr(zc[0], zc[1], z1);
      seg(zA, zB, axC, 1.6);
      F.zt.forEach(function (t) { var p = pr(zc[0], zc[1], t); label([p[0] - 8, p[1]], sfTxt(t), axC, 'right'); });
      label([zB[0], zB[1] - 12], 'z', sfRgb(col.text, 1), 'center', true, true);
      /* ašių padalos (prie z ašies kampo – praleidžiamos, kad nesutaptų) */
      F.tl.forEach(function (t) {
        if (!(zc[1] === yb && t === zc[0])) {
          var mx = pr(t, (yb === F.y[0] ? yb - 0.2 * yh : yb + 0.2 * yh), z0);
          label([mx[0], mx[1]], sfTxt(t), axC);
        }
        if (!(zc[0] === xb && t === zc[1]) && t !== yb) {
          var my = pr((xb === F.x[0] ? xb - 0.2 * xh : xb + 0.2 * xh), t, z0);
          label([my[0], my[1]], sfTxt(t), axC);
        }
      });

      /* Tinklelis ir elementai */
      var N = 26, xs = [], ys = [], Zg = [], P = [], i, j;
      for (i = 0; i <= N; i++) { xs.push(F.x[0] + (F.x[1] - F.x[0]) * i / N); ys.push(F.y[0] + (F.y[1] - F.y[0]) * i / N); }
      for (i = 0; i <= N; i++) {
        Zg.push([]); P.push([]);
        for (j = 0; j <= N; j++) { var zz = F.f(xs[i], ys[j]); Zg[i].push(zz); P[i].push(pr(xs[i], ys[j], zz)); }
      }
      var items = [];
      var lo = sfMix(col.surf2, col.chart, 0.16), hi = sfMix(col.surf2, col.chart, 0.92);
      var mesh = sfRgb(col.text, 0.13);
      var Lx = -0.35, Ly = -ce, Lz = se, LL = Math.sqrt(Lx * Lx + Ly * Ly + Lz * Lz);
      for (i = 0; i < N; i++) {
        for (j = 0; j < N; j++) {
          var A = P[i][j], B = P[i + 1][j], Cc = P[i + 1][j + 1], D = P[i][j + 1];
          var zav = (Zg[i][j] + Zg[i + 1][j] + Zg[i + 1][j + 1] + Zg[i][j + 1]) / 4;
          var dzx = ((Zg[i + 1][j] + Zg[i + 1][j + 1]) - (Zg[i][j] + Zg[i][j + 1])) / 2 / zh * ZS / (2 / N);
          var dzy = ((Zg[i][j + 1] + Zg[i + 1][j + 1]) - (Zg[i][j] + Zg[i + 1][j])) / 2 / zh * ZS / (2 / N);
          var nx = -dzx, ny = -dzy, nz = 1, nl = Math.sqrt(nx * nx + ny * ny + 1);
          var vx = (nx * ca - ny * sa) / nl, vy = (nx * sa + ny * ca) / nl, vz = nz / nl;
          var lam = Math.abs(vx * Lx + vy * Ly + vz * Lz) / LL;
          var t = Math.max(0, Math.min(1, (zav - z0) / (z1 - z0)));
          var c = sfMix(lo, hi, t), sh = 0.62 + 0.38 * lam;
          items.push({ d: (A[2] + B[2] + Cc[2] + D[2]) / 4, k: 'q', p: [A, B, Cc, D], fill: sfRgb([c[0] * sh, c[1] * sh, c[2] * sh], 0.97), mesh: true });
        }
      }
      var floorSegs = [];
      if (mode === 'levels') {
        var Cv = S.C, plC = sfRgb(col.c2, 0.2), lvC = sfRgb(col.exam, 1);
        for (i = 0; i < N; i++) {
          for (j = 0; j < N; j++) {
            var q = [pr(xs[i], ys[j], Cv), pr(xs[i + 1], ys[j], Cv), pr(xs[i + 1], ys[j + 1], Cv), pr(xs[i], ys[j + 1], Cv)];
            var dq = (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4;
            items.push({ d: dq, k: 'q', p: q, fill: plC });
            var sgs = sfCell(xs[i], ys[j], xs[i + 1], ys[j + 1],
              [Zg[i][j] - Cv, Zg[i + 1][j] - Cv, Zg[i + 1][j + 1] - Cv, Zg[i][j + 1] - Cv]);
            var dsurf = (P[i][j][2] + P[i + 1][j][2] + P[i + 1][j + 1][2] + P[i][j + 1][2]) / 4;
            sgs.forEach(function (s) {
              items.push({ d: Math.min(dq, dsurf) - 0.004, k: 's', a: pr(s[0][0], s[0][1], Cv), b: pr(s[1][0], s[1][1], Cv), c: lvC, w: 2.6 });
              floorSegs.push([pr(s[0][0], s[0][1], z0), pr(s[1][0], s[1][1], z0)]);
            });
          }
        }
      }
      if (cobb) {
        /* lygio linijos paviršiuje ir jų projekcijos grindyse */
        var lvS = sfRgb(col.exam, 1);
        F.lv.forEach(function (Cv) {
          for (i = 0; i < N; i++) {
            for (j = 0; j < N; j++) {
              var sg2 = sfCell(xs[i], ys[j], xs[i + 1], ys[j + 1],
                [Zg[i][j] - Cv, Zg[i + 1][j] - Cv, Zg[i + 1][j + 1] - Cv, Zg[i][j + 1] - Cv]);
              if (!sg2.length) continue;
              var ds = (P[i][j][2] + P[i + 1][j][2] + P[i + 1][j + 1][2] + P[i][j + 1][2]) / 4;
              sg2.forEach(function (s) {
                items.push({ d: ds - 0.004, k: 's', a: pr(s[0][0], s[0][1], Cv), b: pr(s[1][0], s[1][1], Cv), c: lvS, w: 2 });
                floorSegs.push([pr(s[0][0], s[0][1], z0), pr(s[1][0], s[1][1], z0)]);
              });
            }
          }
        });
      }
      var tanSeg = null, mark = null;
      if (mode === 'slice') {
        var a0 = S.a, b0 = S.b, plS = sfRgb(col.c3, 0.16), cvC = sfRgb(col.c3, 1), M = 6, NS = 48, k2;
        var fixedY = dir === 'x';
        var r0 = fixedY ? F.x : F.y;
        var at = function (u, z) { return fixedY ? pr(u, b0, z) : pr(a0, u, z); };
        var fu = function (u) { return fixedY ? F.f(u, b0) : F.f(a0, u); };
        for (i = 0; i < N; i++) {
          var u0 = r0[0] + (r0[1] - r0[0]) * i / N, u1 = r0[0] + (r0[1] - r0[0]) * (i + 1) / N;
          for (k2 = 0; k2 < M; k2++) {
            var za = z0 + (z1 - z0) * k2 / M, zb = z0 + (z1 - z0) * (k2 + 1) / M;
            var qq = [at(u0, za), at(u1, za), at(u1, zb), at(u0, zb)];
            items.push({ d: (qq[0][2] + qq[1][2] + qq[2][2] + qq[3][2]) / 4, k: 'q', p: qq, fill: plS });
          }
        }
        var curve = [];
        for (i = 0; i <= NS; i++) { var v0 = r0[0] + (r0[1] - r0[0]) * i / NS; curve.push(at(v0, fu(v0))); }
        var u = fixedY ? a0 : b0, f0 = F.f(a0, b0), m = fixedY ? F.fx(a0, b0) : F.fy(a0, b0);
        var span = (r0[1] - r0[0]) * 0.22, ua = u - span, ub = u + span;
        var clip = function (uu) { return Math.max(z0, Math.min(z1, f0 + m * (uu - u))); };
        if (m !== 0) {
          var zLo = f0 + m * (ua - u), zHi = f0 + m * (ub - u);
          if (zLo < z0 || zLo > z1) ua = u + (clip(ua) - f0) / m;
          if (zHi < z0 || zHi > z1) ub = u + (clip(ub) - f0) / m;
        }
        tanSeg = [at(ua, f0 + m * (ua - u)), at(ub, f0 + m * (ub - u))];
        mark = at(u, f0);
      }
      /* crit: abi pjūvio kreivės per tašką (a; b) ir jų liestinės */
      var critC = null;
      if (crit) {
        critC = [];
        ['x', 'y'].forEach(function (d) {
          var fyx = d === 'x', rr = fyx ? F.x : F.y, cu = [], ii;
          var at2 = function (u, z) { return fyx ? pr(u, S.b, z) : pr(S.a, u, z); };
          var fu2 = function (u) { return fyx ? F.f(u, S.b) : F.f(S.a, u); };
          for (ii = 0; ii <= 48; ii++) { var vv = rr[0] + (rr[1] - rr[0]) * ii / 48; cu.push(at2(vv, fu2(vv))); }
          var u0 = fyx ? S.a : S.b, f00 = F.f(S.a, S.b), mm = fyx ? F.fx(S.a, S.b) : F.fy(S.a, S.b);
          var sp = (rr[1] - rr[0]) * 0.2, ua2 = u0 - sp, ub2 = u0 + sp;
          var zt2 = function (uu) { return f00 + mm * (uu - u0); };
          var cl2 = function (z) { return Math.max(z0, Math.min(z1, z)); };
          if (mm !== 0) {
            if (zt2(ua2) < z0 || zt2(ua2) > z1) ua2 = u0 + (cl2(zt2(ua2)) - f00) / mm;
            if (zt2(ub2) < z0 || zt2(ub2) > z1) ub2 = u0 + (cl2(zt2(ub2)) - f00) / mm;
          }
          critC.push({ cu: cu, t: [at2(ua2, zt2(ua2)), at2(ub2, zt2(ub2))], c: fyx ? col.c3 : col.c2 });
        });
        mark = pr(S.a, S.b, F.f(S.a, S.b));
      }
      /* grindų projekcija */
      floorSegs.forEach(function (s) { seg(s[0], s[1], sfRgb(col.exam, cobb ? 0.55 : 0.85), cobb ? 1.2 : 1.6, [4, 3]); });
      items.sort(function (p, q) { return q.d - p.d; });
      items.forEach(function (it) {
        if (it.k === 'q') poly(it.p, it.fill, it.mesh ? mesh : null, 0.7);
        else seg(it.a, it.b, it.c, it.w);
      });
      if (mode === 'surface') {
        var fz = F.f(S.a, S.b), top = pr(S.a, S.b, fz), bot = pr(S.a, S.b, z0);
        seg(bot, top, sfRgb(col.text, 0.9), 1.6, [5, 4]);
        dot(bot, 4, sfRgb(col.text, 1));
        dot(top, 5.5, sfRgb(col.exam, 1), sfRgb(col.surf, 1));
        label([bot[0] + 10, bot[1] + 12], '(' + sfTxt(S.a) + '; ' + sfTxt(S.b) + ')', sfRgb(col.text, 1), 'left', false, true);
        label([top[0] + 10, top[1] - 12], 'z = ' + sfTxt(fz), sfRgb(col.exam, 1), 'left', false, true);
      }
      if (mode === 'slice') {
        /* pjūvio kreivė – virš paviršiaus, kad matytųsi visa */
        g.lineJoin = 'round'; g.lineCap = 'round';
        [[sfRgb(col.surf, 0.85), 5.5], [cvC, 2.8]].forEach(function (st) {
          g.beginPath(); g.moveTo(curve[0][0], curve[0][1]);
          for (var k = 1; k < curve.length; k++) g.lineTo(curve[k][0], curve[k][1]);
          g.strokeStyle = st[0]; g.lineWidth = st[1]; g.stroke();
        });
        seg(tanSeg[0], tanSeg[1], sfRgb(col.surf, 0.9), 5.5);
        seg(tanSeg[0], tanSeg[1], sfRgb(col.exam, 1), 2.6);
        dot(mark, 5.5, sfRgb(col.exam, 1), sfRgb(col.surf, 1));
      }
      if (crit) {
        g.lineJoin = 'round'; g.lineCap = 'round';
        critC.forEach(function (c) {
          [[sfRgb(col.surf, 0.85), 5.5], [sfRgb(c.c, 1), 2.8]].forEach(function (st) {
            g.beginPath(); g.moveTo(c.cu[0][0], c.cu[0][1]);
            for (var k = 1; k < c.cu.length; k++) g.lineTo(c.cu[k][0], c.cu[k][1]);
            g.strokeStyle = st[0]; g.lineWidth = st[1]; g.stroke();
          });
        });
        critC.forEach(function (c) {
          seg(c.t[0], c.t[1], sfRgb(col.surf, 0.9), 5.5);
          seg(c.t[0], c.t[1], sfRgb(c.c, 1), 2.4, [6, 4]);
        });
        dot(mark, 5.5, sfRgb(col.exam, 1), sfRgb(col.surf, 1));
      }
      cv.setAttribute('aria-label', T.sfAria + ' ' + F.tex.replace(/\^2/g, '²').replace(/[{}]/g, ''));
    }

    /* ---------- lygio linijų žemėlapis (SVG) ---------- */
    function drawMap() {
      if (!map) return;
      var F = FF(), W = 300, H = 300, PL = 36, PR = 286, PT = 16, PB = 266;
      var X = function (x) { return PL + (x - F.x[0]) / (F.x[1] - F.x[0]) * (PR - PL); };
      var Y = function (y) { return PB - (y - F.y[0]) / (F.y[1] - F.y[0]) * (PB - PT); };
      var r1 = function (v) { return Math.round(v * 10) / 10; };
      var s = '', i, j;
      F.tk.forEach(function (t) {
        s += '<line class="grid" x1="' + r1(X(t)) + '" y1="' + PT + '" x2="' + r1(X(t)) + '" y2="' + PB + '"/>';
        s += '<line class="grid" x1="' + PL + '" y1="' + r1(Y(t)) + '" x2="' + PR + '" y2="' + r1(Y(t)) + '"/>';
      });
      var ax0 = F.x[0] <= 0 && F.x[1] >= 0 ? X(0) : PL, ay0 = F.y[0] <= 0 && F.y[1] >= 0 ? Y(0) : PB;
      s += '<line class="ax" x1="' + PL + '" y1="' + r1(ay0) + '" x2="' + PR + '" y2="' + r1(ay0) + '"/>';
      s += '<line class="ax" x1="' + r1(ax0) + '" y1="' + PB + '" x2="' + r1(ax0) + '" y2="' + PT + '"/>';
      F.tl.forEach(function (t) {
        s += '<text class="muted" x="' + r1(X(t)) + '" y="' + (PB + 16) + '" text-anchor="middle">' + sfTxt(t) + '</text>';
        s += '<text class="muted" x="' + (PL - 6) + '" y="' + r1(Y(t) + 4) + '" text-anchor="end">' + sfTxt(t) + '</text>';
      });
      s += '<text class="m" x="' + (PR - 2) + '" y="' + (PB + 30) + '" text-anchor="end">x</text>';
      s += '<text class="m" x="' + (PL - (cobb ? 34 : 24)) + '" y="' + (PT + 4) + '">y</text>';
      var NM = 80;
      function path(C) {
        var d = '';
        for (i = 0; i < NM; i++) {
          var xa = F.x[0] + (F.x[1] - F.x[0]) * i / NM, xb2 = F.x[0] + (F.x[1] - F.x[0]) * (i + 1) / NM;
          for (j = 0; j < NM; j++) {
            var ya = F.y[0] + (F.y[1] - F.y[0]) * j / NM, yb2 = F.y[0] + (F.y[1] - F.y[0]) * (j + 1) / NM;
            sfCell(xa, ya, xb2, yb2, [F.f(xa, ya) - C, F.f(xb2, ya) - C, F.f(xb2, yb2) - C, F.f(xa, yb2) - C]).forEach(function (sg) {
              d += 'M' + r1(X(sg[0][0])) + ' ' + r1(Y(sg[0][1])) + 'L' + r1(X(sg[1][0])) + ' ' + r1(Y(sg[1][1]));
            });
          }
        }
        return d;
      }
      var labs = '', lastL = null;
      F.lv.forEach(function (C) {
        if (C === S.C) return;
        s += '<path class="sf-lv' + (cobb ? ' sf-cd' : '') + '" d="' + path(C) + '"/>';
        var p = F.lab(C);
        if (!p) return;
        var lx = X(p[0]) + 5, ly = Y(p[1]) - 5;
        if (cobb) {
          /* artimų linijų užrašai nepiešiami, kad nesusiliestų */
          if (lastL && Math.abs(lx - lastL[0]) < 22 && Math.abs(ly - lastL[1]) < 16) return;
          lastL = [lx, ly];
          labs += '<text class="sf-lt sf-ton" x="' + r1(lx) + '" y="' + r1(ly) + '">' + sfTxt(C) + '</text>';
        } else labs += '<text class="muted sf-lt" x="' + r1(lx) + '" y="' + r1(ly) + '">' + sfTxt(C) + '</text>';
      });
      if (!cobb) {
        s += '<path class="sf-lv sf-on" d="' + path(S.C) + '"/>';
        var pc = F.lab(S.C);
        if (pc) labs += '<text class="sf-lt sf-ton" x="' + r1(X(pc[0]) + 5) + '" y="' + r1(Y(pc[1]) - 5) + '"><tspan class="i">C</tspan> = ' + sfTxt(S.C) + '</text>';
      }
      map.innerHTML = '<svg class="plot" viewBox="0 0 ' + W + ' ' + (H + 18) + '" role="img" aria-label="' + esc(T.sfMapAria) + '">' + s + labs + '</svg>';
    }

    /* ---------- reikšmės ir paaiškinimai ---------- */
    function texts() {
      var F = FF(), a = S.a, b = S.b;
      if (cobb) {
        out.al.textContent = sfTxt(S.al); out.be.textContent = sfTxt(S.be);
        var sum = Math.round((S.al + S.be) * 100) / 100;
        rich(vals, [{ m: F.tex }, '\u2003', { m: '\\alpha + \\beta = ' + sfNum(sum) }]);
        rich(note, [Math.abs(sum - 1) < 1e-9 ? T.sfCdEq : (sum < 1 ? T.sfCdLess : T.sfCdMore)]);
        return;
      }
      if (mode === 'surface') {
        out.a.textContent = sfTxt(a); out.b.textContent = sfTxt(b);
        rich(vals, [{ m: 'f(' + sfNum(a) + ';\\,' + sfNum(b) + ') = ' + F.val(a, b) + ' = ' + sfNum(F.f(a, b)) }]);
        rich(note, [T.sfSurfNote1, { m: '(' + sfNum(a) + ';\\,' + sfNum(b) + ')' }, T.sfSurfNote2, { m: sfNum(F.f(a, b)) }, '.']);
      } else if (mode === 'levels') {
        out.C.textContent = sfTxt(S.C);
        rich(vals, [{ m: 'f(x;\\,y) = ' + sfNum(S.C) + '\\;\\Longrightarrow\\;' + F.lvl(S.C) }]);
        var C = S.C, parts;
        if (key === 'sq') parts = [T.sfLvSq, { m: '\\sqrt{' + sfNum(C) + '}' + (Math.abs(Math.sqrt(C) - Math.round(Math.sqrt(C))) < 1e-9 ? ' = ' + Math.round(Math.sqrt(C)) : '') }, '.'];
        else if (key === 'lin') parts = [T.sfLvLin, { m: 'y = ' + sfPoly([[-2, 'x'], [C / 2, '']]) }, T.sfLvLin2];
        else parts = [T.sfLvXy, { m: 'y = \\dfrac{' + sfNum(C) + '}{x}' }, T.sfLvXy2, { m: 'xy = ' + sfNum(C) }, '.'];
        rich(note, parts);
      } else if (crit) {
        out.a.textContent = sfTxt(a); out.b.textContent = sfTxt(b);
        var ptc = '(' + sfNum(a) + ';\\,' + sfNum(b) + ')', vx = F.fx(a, b), vy = F.fy(a, b);
        var ex = function (e, v) { return e === sfNum(v) ? sfNum(v) : e + ' = ' + sfNum(v); };
        rich(vals, [{ m: "f'_x = " + F.fxT + ';' }, ' ', { m: "f'_x" + ptc + ' = ' + ex(F.dx(a, b), vx) + ';' }, ' ',
          { m: "f'_y = " + F.fyT + ';' }, ' ', { m: "f'_y" + ptc + ' = ' + ex(F.dy(a, b), vy) }]);
        if (Math.abs(vx) < 1e-9 && Math.abs(vy) < 1e-9) {
          var HA = F.H[0], HB = F.H[1], HC = F.H[2], HD = HA * HC - HB * HB;
          rich(note, [T.sfCritYes, { m: 'A = ' + sfNum(HA) + ',\\; B = ' + sfNum(HB) + ',\\; C = ' + sfNum(HC) + ',\\; D = AC - B^2 = ' + sfNum(HD) },
            HD < 0 ? T.sfCritSad : (HA < 0 ? T.sfCritMax : T.sfCritMin)]);
        } else rich(note, [T.sfCritNo]);
      } else {
        out.a.textContent = sfTxt(a); out.b.textContent = sfTxt(b);
        var byX = dir === 'x', dT = byX ? "z'_x" : "z'_y";
        var dv = byX ? F.fx(a, b) : F.fy(a, b), dExpr = byX ? F.dx(a, b) : F.dy(a, b);
        var pt = '(' + sfNum(a) + ';\\,' + sfNum(b) + ')';
        rich(vals, [{ m: byX ? 'z = f(x;\\,' + sfNum(b) + ') = ' + F.cutX(b) : 'z = f(' + sfNum(a) + ';\\,y) = ' + F.cutY(a) },
          ' ', { m: dT + ' = ' + (byX ? F.fxT : F.fyT) },
          ' ', { m: dT + pt + ' = ' + (dExpr === sfNum(dv) ? sfNum(dv) : dExpr + ' = ' + sfNum(dv)) }]);
        rich(note, byX ?
          [T.sfCutA, { m: 'y = ' + sfNum(b) }, T.sfCutB1, { m: 'x' }, T.sfCutB2, { m: 'x = ' + sfNum(a) }, T.sfCutC, { m: dT + pt + ' = ' + sfNum(dv) }, '.'] :
          [T.sfCutA, { m: 'x = ' + sfNum(a) }, T.sfCutB1, { m: 'y' }, T.sfCutB2, { m: 'y = ' + sfNum(b) }, T.sfCutC, { m: dT + pt + ' = ' + sfNum(dv) }, '.']);
      }
    }
    function draw() { draw3d(); drawMap(); texts(); }

    /* ---------- valdikliai ---------- */
    $all('.sf-fn', box).forEach(function (b) {
      b.addEventListener('click', function () {
        key = b.getAttribute('data-k');
        $all('.sf-fn', box).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        reset(); setRanges(); draw();
      });
    });
    $all('.sf-dir', box).forEach(function (b) {
      b.addEventListener('click', function () {
        dir = b.getAttribute('data-d');
        $all('.sf-dir', box).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        draw();
      });
    });
    sliders.forEach(function (s) {
      inp[s].addEventListener('input', function () { S[s] = parseFloat(inp[s].value); draw(); });
    });
    $all('.sf-rb', box).forEach(function (b) {
      b.addEventListener('click', function () { az += 0.3 * (+b.getAttribute('data-r')); draw3d(); });
    });
    var drag = null;
    cv.addEventListener('pointerdown', function (e) {
      drag = { x: e.clientX, y: e.clientY, az: az, el: el, mouse: e.pointerType === 'mouse' };
      if (cv.setPointerCapture) cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', function (e) {
      if (!drag) return;
      az = drag.az + (e.clientX - drag.x) * 0.012;
      if (drag.mouse) el = Math.max(0.12, Math.min(1.25, drag.el + (e.clientY - drag.y) * 0.008));
      draw3d();
    });
    var end = function () { drag = null; };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    var lastW = 0;
    var onResize = function () {
      var wv = view.clientWidth;
      if (Math.abs(wv - lastW) > 2) { lastW = wv; draw3d(); }
    };
    if (window.ResizeObserver) new ResizeObserver(onResize).observe(view);
    else window.addEventListener('resize', onResize);
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var re = function () { draw3d(); };
      if (mq.addEventListener) mq.addEventListener('change', re); else if (mq.addListener) mq.addListener(re);
    }
    labels(); reset(); setRanges(); draw();
  }

  /* ------------------------------------------------------------------
     9a1. LAGRANŽO UŽDAVINYS  (<div data-widget="lagrange-chart">)
     f = x² + y², apribojimas x + 2y = 10. Slankikliu keičiama taško
     P(x; (10 − x)/2) padėtis tiesėje (x = 0, 1, …, 8). Rodoma lygio linija
     (apskritimas) per P; taške (2; 4) ji liečia tiesę – sąlyginis minimumas.
     ------------------------------------------------------------------ */
  var lgCount = 0;
  function initLagrange(box) {
    var uid = 'lg' + (++lgCount), XM = 10, YM = 6, K0 = 6;
    var W = 340, PL = 36, PR = 316, PT = 20, PB = PT + (PR - PL) * YM / XM, H = PB + 26;
    var X = function (x) { return PL + x / XM * (PR - PL); }, Y = function (y) { return PB - y / YM * (PB - PT); };
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var arc = function (r) {
      var pts = [], k;
      for (k = 0; k <= 90; k++) { var t = k / 90 * Math.PI / 2; pts.push(r1(X(r * Math.cos(t))) + ' ' + r1(Y(r * Math.sin(t)))); }
      return 'M' + pts.join('L');
    };
    var g = '', fl = '', i;
    for (i = 1; i <= XM; i++) {
      g += '<line class="grid" x1="' + r1(X(i)) + '" y1="' + PT + '" x2="' + r1(X(i)) + '" y2="' + PB + '"/>';
      if (i % 2 === 0) g += '<text class="muted" x="' + r1(X(i)) + '" y="' + (PB + 16) + '" text-anchor="middle">' + i + '</text>';
    }
    for (i = 1; i <= YM; i++) {
      g += '<line class="grid" x1="' + PL + '" y1="' + r1(Y(i)) + '" x2="' + PR + '" y2="' + r1(Y(i)) + '"/>';
      if (i % 2 === 0) g += '<text class="muted" x="' + (PL - 7) + '" y="' + r1(Y(i) + 4) + '" text-anchor="end">' + i + '</text>';
    }
    g += '<text class="muted" x="' + (PL - 7) + '" y="' + (PB + 16) + '" text-anchor="end">0</text>';
    g += '<line class="ax" x1="' + PL + '" y1="' + PB + '" x2="' + PR + '" y2="' + PB + '"/><path class="ah" d="M' + (PR + 10) + ' ' + PB + 'L' + PR + ' ' + (PB - 4.5) + 'L' + PR + ' ' + (PB + 4.5) + 'Z"/>';
    g += '<line class="ax" x1="' + PL + '" y1="' + PB + '" x2="' + PL + '" y2="' + PT + '"/><path class="ah" d="M' + PL + ' ' + (PT - 10) + 'L' + (PL - 4.5) + ' ' + PT + 'L' + (PL + 4.5) + ' ' + PT + 'Z"/>';
    g += '<text class="m" x="' + (PR + 2) + '" y="' + (PB - 9) + '">x</text><text class="m" x="' + (PL + 9) + '" y="' + (PT - 4) + '">y</text>';
    for (i = 1; i <= 11; i++) fl += '<path class="lv-faint" d="' + arc(i) + '"/>';
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 6px">' + esc(T.lgHint) + '</p>' +
      '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T.lgAria) + '">' +
        '<defs><clipPath id="' + uid + '-clip"><rect x="' + PL + '" y="' + PT + '" width="' + (PR - PL) + '" height="' + (PB - PT) + '"/></clipPath></defs>' +
        g +
        '<g clip-path="url(#' + uid + '-clip)">' + fl +
          '<line class="ln" x1="' + r1(X(0)) + '" y1="' + r1(Y(5)) + '" x2="' + r1(X(10)) + '" y2="' + r1(Y(0)) + '"/>' +
          '<path class="leg js-cur" style="stroke-width:2.8"/></g>' +
        '<text class="halo js-fl" style="font-weight:700"></text>' +
        '<circle class="pt-hi js-p" r="6"/><text class="halo js-pl" style="font-weight:700">P</text>' +
      '</svg>' +
      '<ul class="chart-legend"><li><span class="sw" aria-hidden="true"></span>' + esc(T.lgLine) + '</li>' +
        '<li><span class="sw sw-env" aria-hidden="true"></span>' + esc(T.lgLevels) + '</li>' +
        '<li><span class="sw sw-e" aria-hidden="true"></span>' + esc(T.lgCur) + '</li></ul>' +
      '<div class="ctrl"><label for="' + uid + '-x" class="js-xlab"></label><input id="' + uid + '-x" type="range" min="0" max="8" step="1" value="' + K0 + '"><output for="' + uid + '-x"></output></div>' +
      '<div class="tryit-eq js-eq1" aria-live="polite"></div>' +
      '<div class="tryit-eq js-eq2"></div>' +
      '<p class="tryit-note js-note"></p>';
    var el = function (c) { return $('.' + c, box); };
    var inp = $('#' + uid + '-x', box), out = $('output[for="' + uid + '-x"]', box);
    renderInline(el('js-xlab'), 'x_P');
    var num = function (v) { var t = String(Number(v.toFixed(2))); return T.decimal === ',' ? t.replace('.', '{,}') : t; };
    var txt = function (v) { var t = String(Number(v.toFixed(2))); return T.decimal === ',' ? t.replace('.', ',') : t; };
    var sq = function (v) { return Math.abs(v - Math.round(v)) < 1e-9 ? num(v) + '^2' : '(' + num(v) + ')^2'; };
    var place = function (e, x, y) { e.setAttribute('x', r1(x)); e.setAttribute('y', r1(y)); };
    function draw() {
      var x = parseInt(inp.value, 10), y = (10 - x) / 2, f = x * x + y * y, r = Math.sqrt(f);
      out.textContent = txt(x);
      el('js-cur').setAttribute('d', arc(r));
      var p = el('js-p');
      p.setAttribute('cx', r1(X(x))); p.setAttribute('cy', r1(Y(y)));
      place(el('js-pl'), X(x) + 9, Y(y) - 9);
      var fl2 = el('js-fl');
      fl2.textContent = 'f = ' + txt(f);
      fl2.setAttribute('text-anchor', 'end');
      place(fl2, X(r) - 5, PB - 6);
      var P = '(' + num(x) + ';\\,' + num(y) + ')';
      el('js-eq1').innerHTML = '<span class="js-m1"></span>';
      renderInline(el('js-m1'), 'P = ' + P);
      el('js-eq2').innerHTML = '<span class="js-m2"></span>';
      renderInline(el('js-m2'), 'f' + P + ' = ' + sq(x) + ' + ' + sq(y) + ' = ' + num(f));
      el('js-note').textContent = x === 2 ? T.lgNoteMin : T.lgNote1 + txt(f) + T.lgNote2;
    }
    inp.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     10a. INTEGRALINĖS KREIVĖS  (<div data-widget="int-curves" data-mode="family|point">)
     f(x) = 2x, pirmykštės F(x) = x² + C (integralinės kreivės).
     family – slankikliai C ir x₀: paryškinta kreivė ir visų kreivių
     lygiagrečios liestinės ties x₀ (nuolydis 2x₀).
     point – taškas P(1; 3) ir slankiklis C: kai C = 2, kreivė eina per P
     (atskiroji funkcija).
     ------------------------------------------------------------------ */
  var icCount = 0;
  function initIntCurves(box) {
    var uid = 'ic' + (++icCount), pt = box.getAttribute('data-mode') === 'point';
    var X0 = -2.5, X1 = 2.5, Y0 = -3, Y1 = 7, CS = [-3, -2, -1, 0, 1, 2, 3, 4, 5];
    var W = 340, PL = 30, PR = 318, PT = 18, PB = 268, H = PB + 22;
    var X = function (x) { return PL + (x - X0) / (X1 - X0) * (PR - PL); };
    var Y = function (y) { return PB - (y - Y0) / (Y1 - Y0) * (PB - PT); };
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var curve = function (c) {
      var p = [], k;
      for (k = 0; k <= 100; k++) { var x = X0 + k / 100 * (X1 - X0); p.push(r1(X(x)) + ' ' + r1(Y(x * x + c))); }
      return 'M' + p.join('L');
    };
    var g = '', fl = '', i, ax = r1(X(0)), ay = r1(Y(0));
    for (i = -2; i <= 2; i++) {
      g += '<line class="grid" x1="' + r1(X(i)) + '" y1="' + PT + '" x2="' + r1(X(i)) + '" y2="' + PB + '"/>';
      if (i) g += '<text class="muted" x="' + r1(X(i)) + '" y="' + r1(Y(0) + 16) + '" text-anchor="middle">' + (i < 0 ? '−' + (-i) : i) + '</text>';
    }
    for (i = -2; i <= 6; i++) {
      g += '<line class="grid" x1="' + PL + '" y1="' + r1(Y(i)) + '" x2="' + PR + '" y2="' + r1(Y(i)) + '"/>';
      if (i && i % 2 === 0) g += '<text class="muted" x="' + r1(X(0) - 6) + '" y="' + r1(Y(i) + 4) + '" text-anchor="end">' + (i < 0 ? '−' + (-i) : i) + '</text>';
    }
    g += '<line class="ax" x1="' + PL + '" y1="' + ay + '" x2="' + PR + '" y2="' + ay + '"/><path class="ah" d="M' + (PR + 10) + ' ' + ay + 'L' + PR + ' ' + (ay - 4.5) + 'L' + PR + ' ' + (ay + 4.5) + 'Z"/>';
    g += '<line class="ax" x1="' + ax + '" y1="' + PB + '" x2="' + ax + '" y2="' + PT + '"/><path class="ah" d="M' + ax + ' ' + (PT - 10) + 'L' + (ax - 4.5) + ' ' + PT + 'L' + (ax + 4.5) + ' ' + PT + 'Z"/>';
    g += '<text class="m" x="' + (PR + 2) + '" y="' + (ay - 9) + '">x</text><text class="m" x="' + (ax + 9) + '" y="' + (PT - 4) + '">y</text>';
    CS.forEach(function (c) { fl += '<path class="lv-faint" d="' + curve(c) + '"/>'; });
    var tans = '';
    if (!pt) CS.forEach(function () { tans += '<line class="ln3 js-tf" style="stroke-width:1.6;stroke-opacity:.55"/>'; });
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 6px">' + esc(pt ? T.icHintPt : T.icHintFam) + '</p>' +
      '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T.icAria) + '">' +
        '<defs><clipPath id="' + uid + '-clip"><rect x="' + PL + '" y="' + PT + '" width="' + (PR - PL) + '" height="' + (PB - PT) + '"/></clipPath></defs>' +
        g +
        '<g clip-path="url(#' + uid + '-clip)">' + fl +
          (pt ? '' : '<line class="guide js-g"/>') +
          '<path class="ln js-cur" style="stroke-width:3.2"/>' + tans +
          (pt ? '' : '<line class="ln3 js-tc" style="stroke-width:2.8"/>') + '</g>' +
        (pt ? '<circle class="pt js-q" r="4.5"/><circle class="pt-hi" cx="' + r1(X(1)) + '" cy="' + r1(Y(3)) + '" r="6"/>' +
              '<text class="halo" x="' + r1(X(1) + 9) + '" y="' + r1(Y(3) + 5) + '" style="font-weight:700">P(1; 3)</text>'
            : '<circle class="pt-hi js-q" r="5.5"/>') +
      '</svg>' +
      '<ul class="chart-legend"><li><span class="sw" aria-hidden="true"></span>' + esc(T.icCur) + '</li>' +
        '<li><span class="sw sw-env" aria-hidden="true"></span>' + esc(T.icOth) + '</li>' +
        (pt ? '<li><span class="sw sw-e" aria-hidden="true"></span>' + esc(T.icPt) + '</li>'
            : '<li><span class="sw sw-3" aria-hidden="true"></span>' + esc(T.icTan) + '</li>') + '</ul>' +
      '<div class="ctrl"><label for="' + uid + '-c" class="js-clab"></label><input id="' + uid + '-c" type="range" min="-2" max="3" step="0.5" value="0"><output for="' + uid + '-c"></output></div>' +
      (pt ? '' : '<div class="ctrl"><label for="' + uid + '-x" class="js-xlab"></label><input id="' + uid + '-x" type="range" min="-2" max="2" step="0.5" value="1"><output for="' + uid + '-x"></output></div>') +
      '<div class="tryit-eq js-eq1" aria-live="polite"></div>' +
      '<div class="tryit-eq js-eq2"></div>' +
      '<p class="tryit-note js-note"></p>';
    var el = function (c) { return $('.' + c, box); };
    var inC = $('#' + uid + '-c', box), outC = $('output[for="' + uid + '-c"]', box);
    var inX = pt ? null : $('#' + uid + '-x', box), outX = pt ? null : $('output[for="' + uid + '-x"]', box);
    renderInline(el('js-clab'), 'C');
    if (!pt) renderInline(el('js-xlab'), 'x_0');
    var num = function (v) { var t = String(Number(v.toFixed(2))); return T.decimal === ',' ? t.replace('.', '{,}') : t; };
    var txt = function (v) { var t = String(Number(v.toFixed(2))).replace('-', '−'); return T.decimal === ',' ? t.replace('.', ',') : t; };
    var par = function (v) { return v < 0 ? '(' + num(v) + ')' : num(v); };
    var fx = function (c) { return 'x^2' + (c > 0 ? ' + ' + num(c) : c < 0 ? ' - ' + num(-c) : ''); };
    var seg = function (e, x0, c) {
      var d = 0.55, y = x0 * x0 + c, m = 2 * x0;
      e.setAttribute('x1', r1(X(x0 - d))); e.setAttribute('y1', r1(Y(y - m * d)));
      e.setAttribute('x2', r1(X(x0 + d))); e.setAttribute('y2', r1(Y(y + m * d)));
    };
    function draw() {
      var c = parseFloat(inC.value), q = el('js-q');
      outC.textContent = txt(c);
      el('js-cur').setAttribute('d', curve(c));
      el('js-eq1').innerHTML = '<span class="js-m1"></span>';
      renderInline(el('js-m1'), 'F(x) = ' + fx(c));
      el('js-eq2').innerHTML = '<span class="js-m2"></span>';
      if (pt) {
        var v = 1 + c;
        q.setAttribute('cx', r1(X(1))); q.setAttribute('cy', r1(Y(v)));
        q.style.display = Math.abs(v - 3) < 1e-9 ? 'none' : '';
        renderInline(el('js-m2'), 'F(1) = 1^2 ' + (c < 0 ? '- ' + num(-c) : '+ ' + num(c)) + ' = ' + num(v));
        el('js-note').textContent = Math.abs(v - 3) < 1e-9 ? T.icNoteYes : T.icNoteNo1 + txt(v) + T.icNoteNo2;
      } else {
        var x0 = parseFloat(inX.value), tf = $all('.js-tf', box);
        outX.textContent = txt(x0);
        var gl = el('js-g');
        gl.setAttribute('x1', r1(X(x0))); gl.setAttribute('x2', r1(X(x0)));
        gl.setAttribute('y1', PT); gl.setAttribute('y2', PB);
        CS.forEach(function (cc, k) { seg(tf[k], x0, cc); });
        seg(el('js-tc'), x0, c);
        q.setAttribute('cx', r1(X(x0))); q.setAttribute('cy', r1(Y(x0 * x0 + c)));
        renderInline(el('js-m2'), "F'(" + num(x0) + ') = f(' + num(x0) + ') = 2\\cdot ' + par(x0) + ' = ' + num(2 * x0));
        el('js-note').textContent = T.icNoteFam;
      }
    }
    inC.addEventListener('input', draw);
    if (inX) inX.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     11a. RYMANO SUMA  (<div data-widget="riemann">)
     f(x) = 0,3x² + 1 intervale [0; 5], tikslus plotas 17,5.
     Slankiklis n (1–50) – stačiakampių skaičius; mygtukai – stačiakampio
     aukščio taškas (kairysis galas, vidurio taškas, dešinysis galas).
     ------------------------------------------------------------------ */
  var rsCount = 0;
  function initRiemann(box) {
    var uid = 'rs' + (++rsCount);
    var A = 0, B = 5, EX = 17.5, f = function (x) { return 0.3 * x * x + 1; };
    var X0 = -0.45, X1 = 5.6, Y0 = -0.9, Y1 = 9.6;
    var W = 360, PL = 14, PR = 340, PT = 14, PB = 250, H = PB + 26;
    var X = function (x) { return PL + (x - X0) / (X1 - X0) * (PR - PL); };
    var Y = function (y) { return PB - (y - Y0) / (Y1 - Y0) * (PB - PT); };
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var g = '', i, ax = r1(X(0)), ay = r1(Y(0)), p = [];
    for (i = 1; i <= 5; i++) {
      g += '<line class="grid" x1="' + r1(X(i)) + '" y1="' + PT + '" x2="' + r1(X(i)) + '" y2="' + PB + '"/>';
      g += '<text class="muted" x="' + r1(X(i)) + '" y="' + r1(ay + 16) + '" text-anchor="middle">' + i + '</text>';
    }
    for (i = 2; i <= 8; i += 2) {
      g += '<line class="grid" x1="' + PL + '" y1="' + r1(Y(i)) + '" x2="' + PR + '" y2="' + r1(Y(i)) + '"/>';
      g += '<text class="muted" x="' + r1(ax - 6) + '" y="' + r1(Y(i) + 4) + '" text-anchor="end">' + i + '</text>';
    }
    g += '<line class="ax" x1="' + PL + '" y1="' + ay + '" x2="' + PR + '" y2="' + ay + '"/><path class="ah" d="M' + (PR + 10) + ' ' + ay + 'L' + PR + ' ' + (ay - 4.5) + 'L' + PR + ' ' + (ay + 4.5) + 'Z"/>';
    g += '<line class="ax" x1="' + ax + '" y1="' + PB + '" x2="' + ax + '" y2="' + PT + '"/><path class="ah" d="M' + ax + ' ' + (PT - 10) + 'L' + (ax - 4.5) + ' ' + PT + 'L' + (ax + 4.5) + ' ' + PT + 'Z"/>';
    g += '<text class="m" x="' + (PR + 2) + '" y="' + (ay - 9) + '">x</text><text class="m" x="' + (ax + 9) + '" y="' + (PT - 2) + '">y</text>';
    for (i = 0; i <= 120; i++) { var xx = X0 + 0.25 + i / 120 * (X1 - X0 - 0.4); p.push(r1(X(xx)) + ' ' + r1(Y(f(xx)))); }
    var meth = [['L', T.rsLeft, ''], ['M', T.rsMid, ' sd-b1'], ['R', T.rsRight, ' sd-b2']];
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 6px">' + esc(T.rsHint) + '</p>' +
      '<div class="sd-btns" role="group" aria-label="' + esc(T.rsGroup) + '">' +
        meth.map(function (m) {
          return '<button type="button" class="sd-btn' + m[2] + '" data-m="' + m[0] + '" aria-pressed="' + (m[0] === 'L') + '"><span class="dot" aria-hidden="true"></span>' + esc(m[1]) + '</button>';
        }).join('') + '</div>' +
      '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T.rsAria) + '">' + g +
        '<g class="js-rects"></g>' +
        '<path class="ln" d="M' + p.join('L') + '"/>' +
        '<g class="js-pts"></g>' +
        '<text class="muted" x="' + r1(X(0) + 4) + '" y="' + r1(ay + 16) + '">0</text>' +
      '</svg>' +
      '<ul class="chart-legend"><li><span class="sw" aria-hidden="true"></span>' + esc(T.rsCur) + '</li>' +
        '<li><span class="sw sw-env" aria-hidden="true"></span>' + esc(T.rsRect) + '</li></ul>' +
      '<div class="ctrl"><label for="' + uid + '-n" class="js-nlab"></label><input id="' + uid + '-n" type="range" min="1" max="50" step="1" value="4"><output for="' + uid + '-n"></output></div>' +
      '<div class="tryit-eq js-e1" aria-live="polite"></div>' +
      '<div class="tryit-eq js-e2"></div>' +
      '<div class="tryit-eq js-e3"></div>' +
      '<p class="tryit-note js-note"></p>';
    var el = function (c) { return $('.' + c, box); };
    var inN = $('#' + uid + '-n', box), outN = $('output[for="' + uid + '-n"]', box), m = 'L';
    renderInline(el('js-nlab'), 'n');
    var num = function (v, d) { var t = String(Number(v.toFixed(d))); return T.decimal === ',' ? t.replace('.', '{,}') : t; };
    function draw() {
      var n = parseInt(inN.value, 10), dx = (B - A) / n, s = 0, r = '', q = '', k;
      outN.textContent = n;
      for (k = 0; k < n; k++) {
        var xl = A + k * dx, xs = m === 'L' ? xl : m === 'R' ? xl + dx : xl + dx / 2, h = f(xs);
        s += h * dx;
        r += '<rect class="rs-rect" x="' + r1(X(xl)) + '" y="' + r1(Y(h)) + '" width="' + r1(X(xl + dx) - X(xl)) + '" height="' + r1(ay - Y(h)) + '"/>';
        if (n <= 25) q += '<circle class="pt-hi" cx="' + r1(X(xs)) + '" cy="' + r1(Y(h)) + '" r="' + (n <= 10 ? 4.5 : 3) + '"/>';
      }
      el('js-rects').innerHTML = r;
      el('js-pts').innerHTML = q;
      el('js-e1').innerHTML = '<span class="js-m1"></span>';
      el('js-e2').innerHTML = '<span class="js-m2"></span> <span class="js-m2b"></span>';
      el('js-e3').innerHTML = '<span class="js-m3"></span>';
      renderInline(el('js-m1'), '\\Delta x = \\dfrac{5 - 0}{' + n + '}' + (n > 1 ? ' = ' + num(dx, 4) : ''));
      var exact = Math.abs(s - Math.round(s * 1000) / 1000) < 1e-9;
      renderInline(el('js-m2'), 'S_{' + n + '} = \\big(f(x_1)' + (n > 2 ? ' + \\ldots' : '') + (n > 1 ? ' + f(x_{' + n + '})' : '') + '\\big)\\Delta x');
      renderInline(el('js-m2b'), (exact ? '= ' : '\\approx ') + num(s, 3));
      renderInline(el('js-m3'), 'S_{' + n + '} - 17{,}5 '.replace('{,}', T.decimal === ',' ? '{,}' : '.') + (Math.abs(s - EX - Math.round((s - EX) * 1000) / 1000) < 1e-9 ? '= ' : '\\approx ') + num(s - EX, 3));
      el('js-note').textContent = (m === 'L' ? T.rsNoteL : m === 'R' ? T.rsNoteR : T.rsNoteM) + T.rsNoteN;
    }
    $all('.sd-btn', box).forEach(function (b) {
      b.addEventListener('click', function () {
        m = b.getAttribute('data-m');
        $all('.sd-btn', box).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        draw();
      });
    });
    inN.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     8a2. LORENCO KREIVĖ IR GINI INDEKSAS  (<div data-widget="gini">)
     L(x) = x^k, k ∈ [1; 6]; G = 2∫(x − x^k)dx = (k − 1)/(k + 1).
     Nelygybės lygis – pagal iki šimtųjų suapvalintą G.
     ------------------------------------------------------------------ */
  var gnCount = 0;
  function initGini(box) {
    var uid = 'gn' + (++gnCount);
    var W = 320, PL = 40, PR = 300, PT = 16, PB = 276, H = PB + 30;
    var X = function (x) { return PL + x * (PR - PL); };
    var Y = function (y) { return PB - y * (PB - PT); };
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var g = '', i;
    for (i = 1; i <= 5; i++) {
      var v = i / 5, lab = (T.decimal === ',' ? String(v).replace('.', ',') : String(v));
      g += '<line class="grid" x1="' + r1(X(v)) + '" y1="' + PT + '" x2="' + r1(X(v)) + '" y2="' + PB + '"/>';
      g += '<line class="grid" x1="' + PL + '" y1="' + r1(Y(v)) + '" x2="' + PR + '" y2="' + r1(Y(v)) + '"/>';
      g += '<text class="muted" x="' + r1(X(v)) + '" y="' + (PB + 16) + '" text-anchor="middle">' + lab + '</text>';
      g += '<text class="muted" x="' + (PL - 6) + '" y="' + r1(Y(v) + 4) + '" text-anchor="end">' + lab + '</text>';
    }
    g += '<line class="ax" x1="' + PL + '" y1="' + PB + '" x2="' + (PR + 8) + '" y2="' + PB + '"/><path class="ah" d="M' + (PR + 16) + ' ' + PB + 'L' + (PR + 6) + ' ' + (PB - 4.5) + 'L' + (PR + 6) + ' ' + (PB + 4.5) + 'Z"/>';
    g += '<line class="ax" x1="' + PL + '" y1="' + PB + '" x2="' + PL + '" y2="' + (PT - 6) + '"/><path class="ah" d="M' + PL + ' ' + (PT - 14) + 'L' + (PL - 4.5) + ' ' + (PT - 4) + 'L' + (PL + 4.5) + ' ' + (PT - 4) + 'Z"/>';
    g += '<text class="m" x="' + (PR + 6) + '" y="' + (PB - 9) + '">x</text><text class="m" x="' + (PL + 9) + '" y="' + (PT - 2) + '">y</text>';
    g += '<text class="muted" x="' + (PL - 6) + '" y="' + (PB + 16) + '" text-anchor="end">0</text>';
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 6px">' + esc(T.gnHint) + '</p>' +
      '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T.gnAria) + '">' + g +
        '<path class="rs-area2 js-b"/><path class="rs-area js-a"/>' +
        '<line class="ln2" x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(1) + '" y2="' + Y(1) + '"/>' +
        '<path class="ln js-c"/>' +
        '<line class="guide js-g1"/><line class="guide js-g2"/><circle class="pt-hi js-p" r="4.5"/>' +
        '<text class="m js-ta" style="font-size:17px;font-weight:700"></text><text class="m js-tb" style="font-size:17px;font-weight:700"></text>' +
      '</svg>' +
      '<ul class="chart-legend"><li><span class="sw" aria-hidden="true"></span>' + esc(T.gnCurve) + '</li>' +
        '<li><span class="sw sw-s" aria-hidden="true"></span>' + esc(T.gnLine) + '</li></ul>' +
      '<div class="ctrl"><label for="' + uid + '-k" class="js-klab"></label><input id="' + uid + '-k" type="range" min="1" max="6" step="0.1" value="2"><output for="' + uid + '-k"></output></div>' +
      '<div class="tryit-eq js-e1" aria-live="polite"></div>' +
      '<div class="tryit-eq js-e2"></div>' +
      '<p class="tryit-note js-note"></p>';
    var el = function (c) { return $('.' + c, box); };
    var inK = $('#' + uid + '-k', box), outK = $('output[for="' + uid + '-k"]', box);
    renderInline(el('js-klab'), 'k');
    var num = function (v, d) { var t = String(Number(v.toFixed(d))); return T.decimal === ',' ? t.replace('.', '{,}') : t; };
    var txt = function (v, d) { var t = String(Number(v.toFixed(d))); return T.decimal === ',' ? t.replace('.', ',') : t; };
    function draw() {
      var k = parseFloat(inK.value), n = 80, j, up = [], lo = [], cv = [];
      outK.textContent = txt(k, 1);
      for (j = 0; j <= n; j++) { var x = j / n, y = Math.pow(x, k); cv.push(r1(X(x)) + ' ' + r1(Y(y))); }
      el('js-c').setAttribute('d', 'M' + cv.join('L'));
      el('js-a').setAttribute('d', 'M' + X(0) + ' ' + Y(0) + 'L' + X(1) + ' ' + Y(1) + 'L' + cv.slice().reverse().join('L') + 'Z');
      el('js-b').setAttribute('d', 'M' + cv.join('L') + 'L' + X(1) + ' ' + Y(0) + 'Z');
      var h = Math.pow(0.5, k);
      el('js-p').setAttribute('cx', X(0.5)); el('js-p').setAttribute('cy', r1(Y(h)));
      var g1 = el('js-g1'), g2 = el('js-g2');
      g1.setAttribute('x1', X(0.5)); g1.setAttribute('x2', X(0.5)); g1.setAttribute('y1', Y(0)); g1.setAttribute('y2', r1(Y(h)));
      g2.setAttribute('x1', X(0)); g2.setAttribute('x2', X(0.5)); g2.setAttribute('y1', r1(Y(h))); g2.setAttribute('y2', r1(Y(h)));
      var ta = el('js-ta'), tb = el('js-tb');
      var xa = 0.62, ya = (xa + Math.pow(xa, k)) / 2;
      ta.setAttribute('x', r1(X(xa) - 6)); ta.setAttribute('y', r1(Y(ya) + 6)); ta.textContent = 'A';
      tb.setAttribute('x', r1(X(0.85))); tb.setAttribute('y', r1(Y(Math.pow(0.85, k) / 2) + 6)); tb.textContent = 'B';
      tb.style.display = Math.pow(0.85, k) > 0.12 ? '' : 'none';
      ta.style.display = (xa - Math.pow(xa, k)) > 0.06 ? '' : 'none';
      var G = (k - 1) / (k + 1), Gr = Math.round(G * 100) / 100;
      var lvl = Gr < 0.30 ? T.gnL1 : Gr <= 0.40 ? T.gnL2 : Gr <= 0.50 ? T.gnL3 : T.gnL4;
      var ks = num(k, 1);
      el('js-e1').innerHTML = '<span class="js-m1"></span>';
      el('js-e2').innerHTML = '<span class="js-m2"></span> <span class="js-m2b"></span>';
      var pw = Math.abs(k - 1) < 1e-9 ? '' : '^{' + ks + '}';
      renderInline(el('js-m1'), 'L(x) = x' + pw);
      renderInline(el('js-m2'), 'G = 2\\displaystyle\\int_0^1 \\left(x - x' + pw + '\\right) dx');
      renderInline(el('js-m2b'), '= \\dfrac{' + ks + ' - 1}{' + ks + ' + 1}' + (Math.abs(G - Math.round(G * 100) / 100) < 1e-9 ? ' = ' : ' \\approx ') + num(G, 2));
      el('js-note').textContent = T.gnHalf.replace('{p}', txt(h * 100, 1)) + ' ' + T.gnLevel.replace('{l}', lvl);
    }
    inK.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     8b4. RIBINĖ PAKEITIMO NORMA  (<div data-widget="mrs-chart">)
     Naudingumo funkcija U = xy, abejingumo kreivės U = 16, 36, 64.
     Slankikliu keičiama krepšelio A(x0; 36/x0) padėtis kreivėje U = 36
     (x0 reikšmės parinktos taip, kad y0 būtų baigtinė dešimtainė trupmena;
     x0 ≤ 7,2, kad laiptelio užrašai nesusiliestų su kreivių užrašais).
     Rodoma liestinė taške A, laiptelis Δx = 1, Δy ≈ MRS = −y0/x0 ir
     tikslus kreivės taškas B(x0 + 1; 36/(x0 + 1)).
     ------------------------------------------------------------------ */
  var mrsCount = 0;
  function initMrsChart(box) {
    var uid = 'mrs' + (++mrsCount), C0 = 36, LV = [16, 36, 64], XM = 12;
    /* data-mode="mrts" – ta pati geometrija gamybos funkcijai Q = xy (izokvantės, MRTS) */
    var prod = box.getAttribute('data-mode') === 'mrts';
    var L = prod ?
      { hint: T.mrtsHint, aria: T.mrtsAria, curve: T.mrtsCurve, step: T.mrtsStep, f: 'Q', dx: "Q'_x", dy: "Q'_y", r: 'MRTS',
        n1: T.mrtsNote1, n2: T.mrtsNote2, n3: T.mrtsNote3, n4: T.mrtsNote4 } :
      { hint: T.mrsHint, aria: T.mrsAria, curve: T.mrsCurve, step: T.mrsStep, f: 'U', dx: 'MU_x', dy: 'MU_y', r: 'MRS',
        n1: T.mrsNote1, n2: T.mrsNote2, n3: T.mrsNote3, n4: T.mrsNote4 };
    var XS = [3, 4, 4.5, 5, 6, 7.2], K0 = 1;
    var W = 340, PL = 36, PR = 316, PT = 18, PB = 298, H = 322;
    var X = function (x) { return PL + x / XM * (PR - PL); }, Y = function (y) { return PB - y / XM * (PB - PT); };
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var g = '', i, k;
    for (i = 2; i <= XM; i += 2) {
      g += '<line class="grid" x1="' + r1(X(i)) + '" y1="' + PT + '" x2="' + r1(X(i)) + '" y2="' + PB + '"/>';
      g += '<line class="grid" x1="' + PL + '" y1="' + r1(Y(i)) + '" x2="' + PR + '" y2="' + r1(Y(i)) + '"/>';
      g += '<text class="muted" x="' + r1(X(i)) + '" y="' + (PB + 16) + '" text-anchor="middle">' + i + '</text>';
      g += '<text class="muted" x="' + (PL - 7) + '" y="' + r1(Y(i) + 4) + '" text-anchor="end">' + i + '</text>';
    }
    g += '<text class="muted" x="' + (PL - 7) + '" y="' + (PB + 16) + '" text-anchor="end">0</text>';
    g += '<line class="ax" x1="' + PL + '" y1="' + PB + '" x2="' + PR + '" y2="' + PB + '"/><path class="ah" d="M' + (PR + 10) + ' ' + PB + 'L' + PR + ' ' + (PB - 4.5) + 'L' + PR + ' ' + (PB + 4.5) + 'Z"/>';
    g += '<line class="ax" x1="' + PL + '" y1="' + PB + '" x2="' + PL + '" y2="' + PT + '"/><path class="ah" d="M' + PL + ' ' + (PT - 10) + 'L' + (PL - 4.5) + ' ' + PT + 'L' + (PL + 4.5) + ' ' + PT + 'Z"/>';
    g += '<text class="m" x="' + (PR + 2) + '" y="' + (PB - 9) + '">x</text><text class="m" x="' + (PL + 9) + '" y="' + (PT - 2) + '">y</text>';
    LV.forEach(function (C) {
      var pts = [], x0 = C / XM;
      for (k = 0; k <= 120; k++) { var xx = x0 + (XM - x0) * k / 120; pts.push(r1(X(xx)) + ' ' + r1(Y(C / xx))); }
      g += '<path class="' + (C === C0 ? 'ln' : 'ln-faint') + '" d="M' + pts.join('L') + '"/>';
      var lx = 11.2;
      g += '<text class="c1 halo" x="' + r1(X(lx)) + '" y="' + r1(Y(C / lx) - 8) + '" text-anchor="middle" style="font-weight:700"><tspan class="i">' + L.f + '</tspan> = ' + C + '</text>';
    });
    box.classList.add('tryit');
    box.innerHTML =
      '<p class="tryit-title">' + ICON.slider + esc(T.tryIt) + '</p>' +
      '<p class="tryit-note" style="margin:0 0 6px">' + esc(L.hint) + '</p>' +
      '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(L.aria) + '">' +
        '<defs><clipPath id="' + uid + '-clip"><rect x="' + PL + '" y="' + PT + '" width="' + (PR - PL) + '" height="' + (PB - PT) + '"/></clipPath></defs>' +
        g +
        '<g clip-path="url(#' + uid + '-clip)"><line class="ln2-dash js-tan"/></g>' +
        '<line class="leg js-hx"/><line class="leg js-vy"/>' +
        '<text class="halo js-dxl" text-anchor="middle" style="font-weight:700">Δx = 1</text><text class="halo js-dyl" style="font-weight:700"></text>' +
        '<circle class="pt js-b" r="5"/><text class="halo js-bl" style="font-weight:700">B</text>' +
        '<circle class="pt-hi js-a" r="6"/><text class="halo js-al" text-anchor="end" style="font-weight:700">A</text>' +
      '</svg>' +
      '<ul class="chart-legend"><li><span class="sw" aria-hidden="true"></span>' + esc(L.curve) + '</li>' +
        '<li><span class="sw sw-dash" aria-hidden="true"></span>' + esc(T.mrsTan) + '</li>' +
        '<li><span class="sw sw-e" aria-hidden="true"></span>' + esc(L.step) + '</li></ul>' +
      '<div class="ctrl"><label for="' + uid + '-x" class="js-xlab"></label><input id="' + uid + '-x" type="range" min="0" max="' + (XS.length - 1) + '" step="1" value="' + K0 + '"><output for="' + uid + '-x"></output></div>' +
      '<div class="tryit-eq js-eq1" aria-live="polite"></div>' +
      '<div class="tryit-eq js-eq2"></div>' +
      '<p class="tryit-note js-note"></p>';
    var el = function (c) { return $('.' + c, box); };
    var inp = $('#' + uid + '-x', box), out = $('output[for="' + uid + '-x"]', box);
    renderInline(el('js-xlab'), 'x_A');
    var num = function (v) { var t = String(Number((Math.abs(v) < 1e-9 ? 0 : v).toFixed(2))); return T.decimal === ',' ? t.replace('.', '{,}') : t; };
    var txt = function (v) { var t = String(Number(Math.abs(v).toFixed(2))); t = T.decimal === ',' ? t.replace('.', ',') : t; return (v < 0 ? '−' : '') + t; };
    var unit = function (v) {
      var r = Math.round(v * 100) / 100, n = Math.round(r), d = n % 10, t = n % 100;
      var one = d === 1 && t !== 11;
      if (!prod) return (Math.abs(r - n) > 1e-9 || one) ? T.mrsUnit1 : T.mrsUnitN;
      /* „pakeisti“ – galininkas: 1 vienetą, 2–9 vienetus, 10–20 vienetų; trupmena – vieneto */
      if (Math.abs(r - n) > 1e-9) return T.mrtsUnitDec;
      if (one) return T.mrtsUnitOne;
      return (d >= 2 && (t < 12 || t > 19)) ? T.mrtsUnitFew : T.mrtsUnitMany;
    };
    var rel = function (v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? ' = ' : ' \\approx '; };
    var line = function (e, a, b) { e.setAttribute('x1', r1(a[0])); e.setAttribute('y1', r1(a[1])); e.setAttribute('x2', r1(b[0])); e.setAttribute('y2', r1(b[1])); };
    var place = function (e, x, y) { e.setAttribute('x', r1(x)); e.setAttribute('y', r1(y)); };
    function draw() {
      var x0 = XS[parseInt(inp.value, 10)], y0 = C0 / x0, m = -y0 / x0, xb = x0 + 1, yb = C0 / xb;
      out.textContent = txt(x0);
      line(el('js-tan'), [X(x0 - 20), Y(y0 - 20 * m)], [X(x0 + 20), Y(y0 + 20 * m)]);
      line(el('js-hx'), [X(x0), Y(y0)], [X(xb), Y(y0)]);
      line(el('js-vy'), [X(xb), Y(y0)], [X(xb), Y(y0 + m)]);
      var a = el('js-a'), b = el('js-b');
      a.setAttribute('cx', r1(X(x0))); a.setAttribute('cy', r1(Y(y0)));
      b.setAttribute('cx', r1(X(xb))); b.setAttribute('cy', r1(Y(yb)));
      place(el('js-al'), X(x0) - 10, Y(y0) + 5);
      place(el('js-bl'), X(xb) + 9, Y(yb) + 15);
      place(el('js-dxl'), (X(x0) + X(xb)) / 2, Y(y0) - 8);
      var dyl = el('js-dyl');
      dyl.textContent = 'Δy ≈ ' + txt(m);
      place(dyl, X(xb) + 8, Y(y0 + m / 2) + 4);
      var A = '(' + num(x0) + ';\\,' + num(y0) + ')';
      el('js-eq1').innerHTML = '<span class="js-m1"></span> <span class="js-m1b" style="margin-left:.35em"></span> <span class="js-m1c" style="margin-left:.35em"></span>';
      renderInline(el('js-m1'), 'A = ' + A + ':');
      renderInline(el('js-m1b'), L.dx + ' = y = ' + num(y0) + ';');
      renderInline(el('js-m1c'), L.dy + ' = x = ' + num(x0));
      el('js-eq2').innerHTML = '<span class="js-m2"></span>';
      renderInline(el('js-m2'), L.r + ' = -\\frac{' + L.dx + '}{' + L.dy + '} = -\\frac{' + num(y0) + '}{' + num(x0) + '}' + rel(m) + num(m));
      var note = el('js-note');
      note.innerHTML = esc(L.n1) + '<span class="js-n1"></span>' + esc(L.n2) + esc(txt(-m)) + ' ' + esc(unit(-m)) + esc(L.n3) + '<span class="js-n2"></span>' + esc(L.n4);
      renderInline(el('js-n1'), A);
      renderInline(el('js-n2'), '\\Delta y = \\frac{36}{' + num(xb) + '} - ' + num(y0) + rel(yb - y0) + num(yb - y0));
    }
    inp.addEventListener('input', draw);
    draw();
  }

  /* ------------------------------------------------------------------
     8c. IŠVESTINĖS ŽENKLŲ SCHEMA (sign-chart)
     <div data-widget="sign-chart" data-spec='{...}'></div>
     spec: fp, f – eilučių užrašai (TeX), v – kintamasis (TeX);
           pts: [{x: "4", z: true – išvestinė lygi 0, o: true – neleistina reikšmė (tuščias taškas)}];
           s: išvestinės ženklai kiekviename intervale ("+" arba "-");
           pts[i].t – taško tipas po tašku funkcijos eilutėje (pvz., "max", "min");
           cc: true – antrosios išvestinės schema: apatinėje eilutėje vietoj rodyklių – „įgaubta“ / „išgaubta“;
           outL / outR: true (numatyta) – kairėje / dešinėje nuo kraštinio taško
           reikšmės nepriklauso apibrėžimo sričiai (pilka sritis); false – sritis tęsiasi iki ∓∞;
           ann: true – privalomų schemos elementų žymos: 1 tiesė su rodykle, 2 kintamasis,
           3 išvestinės eilutė (viršuje), 4 funkcijos eilutė (apačioje).
     Taškai išdėstomi schemiškai (vienodais tarpais), kaip ženklų schemose.
     ------------------------------------------------------------------ */
  function initSignChart(box) {
    var spec;
    try { spec = JSON.parse(box.getAttribute('data-spec')); } catch (e) { return; }
    var pts = spec.pts || [];
    var outL = spec.outL !== false, outR = spec.outR !== false;
    var nb = pts.length + (outL ? 0 : 1) + (outR ? 0 : 1);
    var a = outL ? 14 : 0, b = outR ? 84 : 96;
    var pos = [];
    for (var i = 0; i < nb; i++) pos.push(nb > 1 ? a + (b - a) * i / (nb - 1) : (a + b) / 2);
    var off = outL ? 0 : 1;
    var html = '';
    if (outL) html += '<span class="sc-out" style="left:0;width:' + pos[0] + '%"></span>';
    if (outR) html += '<span class="sc-out" style="left:' + pos[nb - 1] + '%;right:-20px"></span>';
    html += '<span class="sc-axis"></span><span class="sc-var">\\(' + spec.v + '\\)</span>';
    pts.forEach(function (p, k) {
      var x = pos[k + off];
      html += '<span class="sc-guide" style="left:' + x + '%"></span>' +
        '<span class="sc-dot' + (p.o ? ' open' : '') + '" style="left:' + x + '%"></span>' +
        '<span class="sc-tick" style="left:' + x + '%">\\(' + p.x + '\\)</span>' +
        (p.z ? '<span class="sc-zero" style="left:' + x + '%">\\(0\\)</span>' : '') +
        (p.t ? '<span class="sc-type" style="left:' + x + '%">' + esc(p.t) + '</span>' : '');
    });
    var signs = spec.s || [], words = [];
    for (var k = 0; k < nb - 1; k++) {
      var c = (pos[k] + pos[k + 1]) / 2, up = signs[k] === '+';
      html += '<span class="sc-sign" style="left:' + c + '%">\\(' + (up ? '+' : '-') + '\\)</span>';
      if (spec.cc) {
        html += '<span class="sc-cc" style="left:' + c + '%">' + esc(up ? T.concUp : T.concDown) + '</span>';
        words.push(up ? T.concUp : T.concDown);
      } else {
        html += '<span class="sc-arr ' + (up ? 'up' : 'down') + '" style="left:' + c + '%"><svg viewBox="0 0 24 24" aria-hidden="true">' +
          (up ? '<path d="M5 19L19 5M10 5h9v9"/>' : '<path d="M5 5l14 14M19 10v9h-9"/>') + '</svg></span>';
        words.push(up ? T.incr : T.decr);
      }
    }
    var bn = function (n) { return spec.ann ? '<span class="sc-bn">' + n + '</span>' : ''; };
    if (spec.ann) html += '<span class="sc-bn sc-bn-ax">1</span><span class="sc-bn sc-bn-var">2</span>';
    box.innerHTML = '<div class="signchart' + (spec.ann ? ' sc-ann' : '') + '" role="img" aria-label="' + esc(spec.aria || (T.signAria + ': ' + words.join(', '))) + '">' +
      '<div class="sc-lab sc-top">' + bn(3) + '\\(' + spec.fp + '\\)</div>' +
      '<div class="sc-lab sc-bot">' + bn(4) + '\\(' + spec.f + '\\)</div>' +
      '<div class="sc-track">' + html + '</div></div>';
  }

  /* ------------------------------------------------------------------
     9. FORMULĖS (KaTeX)
     Eilutėje: \( ... \)    Atskiroje eilutėje: \[ ... \]
     ------------------------------------------------------------------ */
  function renderMath(root) {
    if (typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(root, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false,
      trust: function (c) { return c.command === '\\htmlClass'; },
      strict: function (code) { return code === 'htmlExtension' ? 'ignore' : 'warn'; },
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'svg']
    });
  }
  function renderInline(el, tex) {
    if (window.katex) window.katex.render(tex, el, { throwOnError: false });
    else el.textContent = tex;
  }


  /* ------------------------------------------------------------------
     TIESINIO PROGRAMAVIMO BRĖŽINYS (lp-chart)
     <div data-widget="lp-chart" data-spec='{...}'></div>
     spec: x/y: [min, max, padala, užrašai kas k padalų];
           c: apribojimai {a, b, s: "le"|"ge", r, lab, col: 1–5, lt: užrašo vieta 0–1,
              arr: rodyklių vietos [0–1], lo: užrašo poslinkis px};
           nn: "xy" | "x" | "y" – neneigiamumo sąlygos (tik aibei);
           shade: true – nuspalvinti visų apribojimų sankirtą;
           pts: [{x, y, lab, p: n|ne|e|se|s|sw|w|nw, hi: true}];
           maxh – didžiausias brėžinio aukštis (numatytasis 330);
           free: true – ašių masteliai skirtingi (brėžinys užpildo visą plotą);
           rot: true – tiesės užrašas pasukamas lygiagrečiai tiesei (lt – vieta, lo – atstumas);
           test: [x, y] – tikrinimo taškas; aria: aprašas;
           ann: true – privalomų grafiko elementų žymos 1–5 (ašių pavadinimai, koordinačių pradžia,
              vienetinė atkarpa, tiesės pavadinimas, leistina aibė); vietas galima nurodyti
              duomenų koordinatėmis: ann: {ax: [[x, y], [x, y]], o: [x, y], u: [x, y], lab: [x, y], set: [x, y]}.
     ------------------------------------------------------------------ */
  function initLpChart(box) {
    var sp;
    try { sp = JSON.parse(box.getAttribute('data-spec')); } catch (e) { return; }
    var xr = sp.x, yr = sp.y, W = 340, Lp = 30, Rp = 22, Tp = 22, Bp = 26, MAXH = sp.maxh || 330;
    var s = Math.min((W - Lp - Rp) / (xr[1] - xr[0]), (MAXH - Tp - Bp) / (yr[1] - yr[0]));
    var sx = s, sy = s;
    if (sp.free) { sx = (W - Lp - Rp) / (xr[1] - xr[0]); sy = (MAXH - Tp - Bp) / (yr[1] - yr[0]); }
    var pw = sx * (xr[1] - xr[0]), ph = sy * (yr[1] - yr[0]);
    var x0 = Lp + ((W - Lp - Rp) - pw) / 2, H = Math.round(Tp + ph + Bp);
    function X(x) { return +(x0 + (x - xr[0]) * sx).toFixed(1); }
    function Y(y) { return +(Tp + (yr[1] - y) * sy).toFixed(1); }
    var cons = sp.c || [];

    // pusplokštumė a*x + b*y <= r
    function hp(c) { return c.s === 'ge' ? { a: -c.a, b: -c.b, r: -c.r } : { a: c.a, b: c.b, r: c.r }; }
    function clip(poly, h) {
      var out = [];
      for (var i = 0; i < poly.length; i++) {
        var P = poly[i], Q = poly[(i + 1) % poly.length];
        var fp = h.a * P[0] + h.b * P[1] - h.r, fq = h.a * Q[0] + h.b * Q[1] - h.r;
        if (fp <= 1e-9) out.push(P);
        if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) {
          var t = fp / (fp - fq);
          out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
        }
      }
      return out;
    }
    var rect = [[xr[0], yr[0]], [xr[1], yr[0]], [xr[1], yr[1]], [xr[0], yr[1]]];
    // tiesės atkarpa lango ribose
    function seg(c) {
      var pts = [], E = 1e-9;
      if (Math.abs(c.b) > E) [xr[0], xr[1]].forEach(function (x) { var y = (c.r - c.a * x) / c.b; if (y >= yr[0] - E && y <= yr[1] + E) pts.push([x, y]); });
      if (Math.abs(c.a) > E) [yr[0], yr[1]].forEach(function (y) { var x = (c.r - c.b * y) / c.a; if (x >= xr[0] - E && x <= xr[1] + E) pts.push([x, y]); });
      pts.sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; });
      return pts.length >= 2 ? [pts[0], pts[pts.length - 1]] : null;
    }
    function eq(str) {
      return esc(str).replace(/([a-z])/g, '<tspan class="i">$1</tspan>');
    }

    var g = '';
    // tinklelis
    var tx = xr[2] || 1, ty = yr[2] || 1, lx = xr[3] || 1, ly = yr[3] || 1;
    var i0 = Math.ceil(xr[0] / tx - 1e-9), i1 = Math.floor(xr[1] / tx + 1e-9);
    var j0 = Math.ceil(yr[0] / ty - 1e-9), j1 = Math.floor(yr[1] / ty + 1e-9);
    for (var i = i0; i <= i1; i++) g += '<line class="grid" x1="' + X(i * tx) + '" y1="' + Y(yr[0]) + '" x2="' + X(i * tx) + '" y2="' + Y(yr[1]) + '"/>';
    for (var j = j0; j <= j1; j++) g += '<line class="grid" x1="' + X(xr[0]) + '" y1="' + Y(j * ty) + '" x2="' + X(xr[1]) + '" y2="' + Y(j * ty) + '"/>';

    // leistinųjų sprendinių aibė
    var regionPoly = null, labPos = [];
    if (sp.shade !== false) {
      var poly = rect.slice();
      var all = cons.map(hp);
      if ((sp.nn || '').indexOf('x') >= 0) all.push({ a: -1, b: 0, r: 0 });
      if ((sp.nn || '').indexOf('y') >= 0) all.push({ a: 0, b: -1, r: 0 });
      all.forEach(function (h) { if (poly.length) poly = clip(poly, h); });
      regionPoly = poly;
      if (poly.length > 2) g += '<path class="lp-region" d="M' + poly.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L') + 'Z"/>';
    }

    // ašys
    var ax0 = Math.min(Math.max(0, xr[0]), xr[1]), ay0 = Math.min(Math.max(0, yr[0]), yr[1]);
    var xe = X(xr[1]) + 12, yt = Y(yr[1]) - 12;
    g += '<line class="ax" x1="' + X(xr[0]) + '" y1="' + Y(ay0) + '" x2="' + xe + '" y2="' + Y(ay0) + '"/>' +
         '<path class="ah" d="M' + (xe + 7) + ' ' + Y(ay0) + 'l-9 -4.5v9z"/>' +
         '<line class="ax" x1="' + X(ax0) + '" y1="' + Y(yr[0]) + '" x2="' + X(ax0) + '" y2="' + yt + '"/>' +
         '<path class="ah" d="M' + X(ax0) + ' ' + (yt - 7) + 'l-4.5 9h9z"/>' +
         '<text class="m" x="' + (xe + 2) + '" y="' + (Y(ay0) + 17) + '" text-anchor="middle">x</text>' +
         '<text class="m" x="' + (X(ax0) - 11) + '" y="' + (yt - 1) + '" text-anchor="middle">y</text>';
    // padalos ir skaičiai (vienetinė atkarpa)
    for (i = i0; i <= i1; i++) {
      if (i === 0) continue;
      var vx = clean(i * tx);
      g += '<line class="ax" x1="' + X(vx) + '" y1="' + (Y(ay0) - 3) + '" x2="' + X(vx) + '" y2="' + (Y(ay0) + 3) + '"/>';
      if (i % lx === 0 && !(i === -1 && lx === 1)) g += '<text class="lp-tick halo" x="' + X(vx) + '" y="' + (Y(ay0) + 14) + '" text-anchor="middle">' + decStr(vx) + '</text>';
    }
    for (j = j0; j <= j1; j++) {
      if (j === 0) continue;
      var vy = clean(j * ty);
      g += '<line class="ax" x1="' + (X(ax0) - 3) + '" y1="' + Y(vy) + '" x2="' + (X(ax0) + 3) + '" y2="' + Y(vy) + '"/>';
      if (j % ly === 0 && !(j === -1 && ly === 1)) g += '<text class="lp-tick halo" x="' + (X(ax0) - 6) + '" y="' + (Y(vy) + 3.5) + '" text-anchor="end">' + decStr(vy) + '</text>';
    }
    g += '<text class="m halo" x="' + (X(ax0) - 7) + '" y="' + (Y(ay0) + 15) + '" text-anchor="end">O</text>';

    // tiesės, rodyklės ir jų lygtys
    cons.forEach(function (c) {
      var sg = seg(c);
      if (!sg) return;
      var k = c.col || 1;
      g += '<line class="lp-l' + k + '" x1="' + X(sg[0][0]) + '" y1="' + Y(sg[0][1]) + '" x2="' + X(sg[1][0]) + '" y2="' + Y(sg[1][1]) + '"/>';
      var n = c.s === 'ge' ? [c.a, c.b] : [-c.a, -c.b];
      n = [n[0] / sx, n[1] / sy]; // statmuo ekrano koordinatėse (kai ašių masteliai skiriasi)
      var nl = Math.sqrt(n[0] * n[0] + n[1] * n[1]), ux = n[0] / nl, uy = -n[1] / nl; // svg kryptis
      (c.arr || [0.22, 0.7]).forEach(function (t) {
        var px = X(sg[0][0] + t * (sg[1][0] - sg[0][0])), py = Y(sg[0][1] + t * (sg[1][1] - sg[0][1]));
        var qx = px + 15 * ux, qy = py + 15 * uy;
        var hx = qx + 5 * ux, hy = qy + 5 * uy, wx = -uy * 4, wy = ux * 4;
        g += '<line class="lp-a' + k + '" x1="' + px + '" y1="' + py + '" x2="' + qx.toFixed(1) + '" y2="' + qy.toFixed(1) + '"/>' +
             '<path class="lp-h' + k + '" d="M' + hx.toFixed(1) + ' ' + hy.toFixed(1) + 'L' + (qx + wx).toFixed(1) + ' ' + (qy + wy).toFixed(1) + 'L' + (qx - wx).toFixed(1) + ' ' + (qy - wy).toFixed(1) + 'Z"/>';
      });
      if (c.lab) {
        var t = c.lt == null ? 0.88 : c.lt, off = c.lo == null ? 12 : c.lo;
        var lxp = X(sg[0][0] + t * (sg[1][0] - sg[0][0])) - off * ux, lyp = Y(sg[0][1] + t * (sg[1][1] - sg[0][1])) - off * uy;
        if (c.rot) {
          // užrašas lygiagretus tiesei
          var ang = Math.atan2(Y(sg[1][1]) - Y(sg[0][1]), X(sg[1][0]) - X(sg[0][0])) * 180 / Math.PI;
          if (ang > 90) ang -= 180;
          if (ang <= -90) ang += 180;
          labPos.push({ x: lxp - 16 * (off >= 0 ? ux : -ux), y: lyp - 16 * (off >= 0 ? uy : -uy) });
          g += '<text class="lp-lab c' + k + ' halo" x="' + lxp.toFixed(1) + '" y="' + lyp.toFixed(1) + '" dy="0.35em" text-anchor="middle" transform="rotate(' + ang.toFixed(1) + ' ' + lxp.toFixed(1) + ' ' + lyp.toFixed(1) + ')">' + eq(c.lab) + '</text>';
          return;
        }
        var dir = off >= 0 ? -ux : ux;
        var anc = c.la || (Math.abs(dir) < 0.3 ? 'middle' : (dir > 0 ? 'start' : 'end'));
        var wEst = c.lab.length * 7.4;
        if (anc === 'start' && lxp + wEst > W - 2) { anc = 'end'; lxp = Math.min(lxp, W - 3); }
        if (anc === 'end' && lxp - wEst < 2) { anc = 'start'; lxp = Math.max(lxp, 3); }
        if (anc === 'middle') lxp = Math.min(Math.max(lxp, wEst / 2 + 2), W - wEst / 2 - 2);
        labPos.push({ x: anc === 'start' ? lxp - 11 : (anc === 'end' ? lxp + 11 : lxp), y: anc === 'middle' ? lyp - 12 : lyp });
        g += '<text class="lp-lab c' + k + ' halo" x="' + lxp.toFixed(1) + '" y="' + (lyp + 4).toFixed(1) + '" text-anchor="' + anc + '">' + eq(c.lab) + '</text>';
      }
    });

    // tikrinimo taškas
    if (sp.test) g += '<circle class="lp-test" cx="' + X(sp.test[0]) + '" cy="' + Y(sp.test[1]) + '" r="4.5"/>';

    // viršūnės
    var OFF = { n: [0, -9, 'middle'], ne: [7, -7, 'start'], e: [9, 4, 'start'], se: [7, 15, 'start'], s: [0, 17, 'middle'], sw: [-7, 15, 'end'], w: [-9, 4, 'end'], nw: [-7, -7, 'end'] };
    (sp.pts || []).forEach(function (p) {
      var o = OFF[p.p || 'ne'];
      g += '<circle class="' + (p.hi ? 'pt-hi' : 'pt') + '" cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="' + (p.hi ? 5 : 4) + '"/>';
      if (p.lab) g += '<text class="lp-pt halo" x="' + (X(p.x) + o[0]) + '" y="' + (Y(p.y) + o[1]) + '" text-anchor="' + o[2] + '">' + esc(p.lab) + '</text>';
    });

    // privalomų grafiko elementų žymos
    if (sp.ann) {
      var an = sp.ann === true ? {} : sp.ann;
      var bdg = function (n, x, y) {
        return '<g class="badge"><circle cx="' + (+x).toFixed(1) + '" cy="' + (+y).toFixed(1) + '" r="7.5"/><text x="' + (+x).toFixed(1) + '" y="' + (+y + 3.6).toFixed(1) + '" text-anchor="middle">' + n + '</text></g>';
      };
      var at = function (d) { return [X(d[0]), Y(d[1])]; };
      g += '<line class="leg" style="stroke-width:3.5" x1="' + X(ax0) + '" y1="' + Y(ay0) + '" x2="' + X(ax0 + tx) + '" y2="' + Y(ay0) + '"/>' +
           '<line class="leg" style="stroke-width:3.5" x1="' + X(ax0) + '" y1="' + Y(ay0) + '" x2="' + X(ax0) + '" y2="' + Y(ay0 + ty) + '"/>';
      var axp = an.ax ? an.ax.map(at) : [[xe - 3, Y(ay0) - 13], [X(ax0) - 26, yt - 3]];
      var op = an.o ? at(an.o) : [X(ax0) - 27, Y(ay0) + 11];
      var upx = an.u ? at(an.u) : [(X(ax0) + X(ax0 + tx)) / 2, Y(ay0) + 11];
      var lp = an.lab ? at(an.lab) : (labPos[0] ? [labPos[0].x, labPos[0].y] : null);
      var stp = null;
      if (an.set) stp = at(an.set);
      else if (regionPoly && regionPoly.length > 2) {
        var cx = 0, cy = 0;
        regionPoly.forEach(function (q) { cx += q[0]; cy += q[1]; });
        stp = at([cx / regionPoly.length, cy / regionPoly.length]);
      }
      g += bdg(1, axp[0][0], axp[0][1]) + bdg(1, axp[1][0], axp[1][1]) + bdg(2, op[0], op[1]) + bdg(3, upx[0], upx[1]) +
           (lp ? bdg(4, lp[0], lp[1]) : '') + (stp ? bdg(5, stp[0], stp[1]) : '');
    }

    box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(sp.aria || '') + '">' + g + '</svg>';
  }

  /* ------------------------------------------------------------------
     Nuorodos į puslapius, kurių šia kalba dar nėra.
     Turinio nuoroda į to paties aplanko failą (pvz., „tema-2-...html#pavyzdys-1“),
     kurio PAGES įraše href[LANG] dar tuščias, nukreipiama į kitos kalbos puslapį,
     o po nuorodos tekstu pridedamas prierašas (T.inOther). Kai puslapis sukuriamas
     ir jo vardas įrašomas į PAGES, nuoroda ima vesti į jį automatiškai.
     ------------------------------------------------------------------ */
  function resolveLinks() {
    var byFile = {};
    Object.keys(PAGES).forEach(function (k) {
      var h = PAGES[k].href || {};
      if (h.lt) byFile[h.lt] = h;
      if (h.en) byFile[h.en] = h;
    });
    $all('main a[href]').forEach(function (a) {
      var raw = a.getAttribute('href');
      var m = /^([a-z0-9-]+\.html)(#.*)?$/i.exec(raw || '');
      if (!m) return;
      var h = byFile[m[1]];
      if (!h || h[LANG]) return;
      var target = h[OTHER];
      if (!target) return;
      a.setAttribute('href', '../' + OTHER + '/' + target + (m[2] || ''));
      a.setAttribute('hreflang', OTHER);
      var note = document.createElement('span');
      note.className = 'lang-note';
      note.textContent = ' ' + T.inOther;
      var txt = a.lastChild;
      if (txt && txt.nodeType === 3 && /\s*→\s*$/.test(txt.nodeValue)) {
        txt.nodeValue = txt.nodeValue.replace(/\s*→\s*$/, '');
        a.appendChild(note);
        a.appendChild(document.createTextNode(' →'));
      } else {
        a.appendChild(note);
      }
    });
  }

  /* ------------------------------------------------------------------
     Paleidimas
     ------------------------------------------------------------------ */
  function init() {
    buildHeader();
    buildCrumbs();
    buildFooter();
    buildCoursePath();
    buildModelGrid();
    buildPager();
    fillI18n();
    resolveLinks();
    $all('[data-widget="market-chart"]').forEach(initMarketChart);
    $all('[data-widget="breakeven-chart"]').forEach(initBreakEvenChart);
    $all('[data-widget="means-chart"]').forEach(initMeansChart);
    $all('[data-widget="lp-chart"]').forEach(initLpChart);
    $all('[data-widget="sign-chart"]').forEach(initSignChart);
    renderMath(document.body);
    $all('.example').forEach(initExample);
    $all('.quiz').forEach(function (qz) {
      var numbering = qz.getAttribute('data-numbering');
      $all('.q', qz).forEach(function (q, i) { initQuestion(q, i, numbering); });
    });
    $all('[data-widget="line-explorer"]').forEach(initLineExplorer);
    $all('[data-widget="deriv-explorer"]').forEach(initDerivExplorer);
    $all('[data-widget="second-deriv"]').forEach(initSecondDeriv);
    $all('[data-widget="surface3d"]').forEach(initSurface3d);
    $all('[data-widget="mrs-chart"]').forEach(initMrsChart);
    $all('[data-widget="lagrange-chart"]').forEach(initLagrange);
    $all('[data-widget="int-curves"]').forEach(initIntCurves);
    $all('[data-widget="riemann"]').forEach(initRiemann);
    $all('[data-widget="gini"]').forEach(initGini);
    initTerms();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
