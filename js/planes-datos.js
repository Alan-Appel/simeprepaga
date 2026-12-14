/* Coberturas de los planes reales, tomadas de los documentos de SIME entregados por Alan el 12/12/2026:
   «Plan VIDA», «Plan VIDA PLUS» (Material de consulta del beneficiario), «Plan Dorado», «Plan Dorado PLUS» (Anexo de coberturas)
   y «Plan Azul» (Plan de Cobertura Especializada en Salud Prostática).
   Regla: solo lo que dicen los documentos. Lo que el documento no menciona = «No informado». Lo que el documento excluye
   expresamente (incluida su cláusula general "todo lo no contemplado queda excluido") = «No incluido».
   Lo que el documento dice de forma contradictoria se marca en «dudas» y no se presenta como dato firme.
   Sin precios: la publicación de precios espera la decisión de Alan / SIME. */
window.SIME_PLANES_DATOS = (function () {
  var SB = 'Sanatorio Santa Bárbara';
  var REQ_GEN = [
    'Credencial vigente del plan y cédula de identidad para usar cualquier servicio.',
    'Órdenes médicas con diagnóstico presuntivo, firma, sello y registro del profesional, relacionadas con la especialidad.',
    'Los estudios y prácticas que lo requieran se autorizan (visación) antes de realizarse.'
  ];

  var vida = {
    fuente: 'Plan VIDA · Material de consulta del beneficiario (SIME S.A.)',
    desc: 'Consultas, urgencias, estudios, internación clínica y quirúrgica, maternidad y terapia intensiva. Internaciones, maternidad y terapia intensiva, exclusivamente en el ' + SB + '.',
    cov: {
      consultas: ['inc', 'Clínica médica ilimitada y 33 especialidades con topes por especialidad. Vigencia inmediata.'],
      estudios: ['inc', 'Laboratorio de rutina y radiografías inmediatos; laboratorio complementario, ecografías y estudios especializados de 60 a 180 días.'],
      urgencias: ['inc', 'Ilimitadas en el ' + SB + '; hasta 5 por año por grupo familiar en otros sanatorios habilitados.'],
      internacion: ['inc', 'Clínica a los 180 días (15 días/año), quirúrgica a los 180/300 días (10 días/año), hasta 2 cirugías del listado por año y terapia intensiva a los 365 días.'],
      maternidad: ['inc', 'Parto normal o cesárea para la titular o cónyuge del titular, a los 365 días.'],
      odontologia: ['no', 'No figura entre las prestaciones del plan.']
    },
    grupos: [
      { t: 'Consultas médicas', filas: [
        ['Clínica médica', 'Ilimitada', 'Inmediata'],
        ['Ginecología y Obstetricia, Pediatría clínica', 'Hasta 3 consultas por mes, por beneficiario', 'Inmediata'],
        ['Alergia, Cirugía general y pediátrica, Diabetología, Gastroenterología, Geriatría, Hematología, Mastología, Medicina familiar, Neumología, Nutrición, Oftalmología, Otorrinolaringología, Traumatología, Urología', 'Hasta 4 consultas por mes del conjunto, por beneficiario', 'Inmediata'],
        ['Cardiología clínica y pediátrica, Coloproctología, Dermatología, Endocrinología, Flebología, Fonoaudiología, Infectología, Nefrología, Neurocirugía, Neurología y Neurología pediátrica, Oncología, Psicología, Reumatología', 'Hasta 3 consultas por año, por beneficiario', 'Inmediata']
      ], nota: 'Alergia no incluye test alérgico. Nutrición no incluye dieta.' },
      { t: 'Urgencias y enfermería', filas: [
        ['Urgencias en el ' + SB, 'Ilimitadas · sala u observación hasta 3 h · medicamentos y descartables hasta Gs. 100.000 por evento', 'Inmediata'],
        ['Urgencias en otros sanatorios habilitados', 'Hasta 5 por año por grupo familiar · observación hasta 1 h · hasta Gs. 50.000 por evento', 'Inmediata'],
        ['Enfermería (presión, curación simple, hemoglucotest, aplicaciones)', 'Una vez cada 24 h · hasta Gs. 100.000 por evento', 'Inmediata'],
        ['Nebulizaciones', 'Hasta 8 por beneficiario por año · oxígeno hasta Gs. 50.000', 'Inmediata'],
        ['Ambulancia (Asunción y Gran Asunción, radio de 30 km)', 'Hasta 3 por año por grupo familiar', 'Inmediata'],
        ['Primeros auxilios y procedimientos menores (suturas, yesos, sondas, curaciones y otros del listado)', 'Hasta 5 por año por grupo familiar en el ' + SB + ' · hasta 2 en otros sanatorios', '60 días']
      ] },
      { t: 'Estudios y análisis', filas: [
        ['Laboratorio de rutina (hemograma, glucosa, perfil lipídico, orina y otros del anexo)', 'Hasta 3 por determinación · máximo 60 por año, por beneficiario', 'Inmediata'],
        ['Radiografías simples', 'Hasta 10 por año por grupo familiar · hasta 2 posiciones', 'Inmediata'],
        ['Laboratorio complementario o especializado', 'Hasta 2 por determinación · máximo 60 por año, por beneficiario', '90 días'],
        ['Ecografías (abdomen, ginecológica, renal, tiroides, mamaria y otras)', 'Hasta 10 por año por grupo familiar', '90 a 120 días'],
        ['Electrocardiograma', '3 por año por grupo familiar', '60 días'],
        ['Anatomía patológica, audiometría, ecocardiograma Doppler, impedanciometría, PAP y colposcopía, timpanometría', '2 por año por grupo familiar', '60 días'],
        ['Mamografía bilateral digital', '1 por año por grupo familiar', '60 días'],
        ['Espirometría, Holter / MAPA', '1 por año por grupo familiar', '90 días'],
        ['Electroencefalograma, ergometría', '2 por año por grupo familiar', '120 días'],
        ['Tomografía axial computarizada', '1 por año por grupo familiar', '120 días'],
        ['Endoscopía digestiva alta y baja', '1 por año por grupo familiar · medicamentos y descartables hasta Gs. 200.000', '180 días'],
        ['Ecografías prenatales (titular o cónyuge)', 'Obstétrica pélvica 3 por embarazo; transvaginal, morfológica, monitoreo fetal y perfil biofísico 1 por embarazo', '90 días'],
        ['Fisioterapia ambulatoria (motora o respiratoria)', 'Hasta 10 sesiones por año por grupo familiar', '90 días']
      ], nota: 'AngioTAC, PieloTAC y Entero-TAC no tienen cobertura. Contrastes, medicamentos y uso de equipos, a cargo del beneficiario.' },
      { t: 'Internación y cirugías', filas: [
        ['Internación clínica (habitación privada) en el ' + SB, '15 días por año por grupo familiar · hasta 5 por evento · medicamentos hasta Gs. 1.000.000 por evento', '180 días (eventos agudos)'],
        ['Internación quirúrgica en el ' + SB, '10 días por año por grupo familiar · hasta 5 por evento · medicamentos hasta Gs. 1.000.000 por evento', '180 días agudas · 300 días programadas'],
        ['Cirugías del listado (apendicectomía, colecistectomía, histerectomía, cataratas, amígdalas, prostatectomía y otras)', 'Hasta 2 del conjunto por año por grupo familiar', '180 / 300 días'],
        ['Terapia intensiva (adultos y niños mayores de 30 días)', 'Hasta 5 días por año por grupo familiar · medicamentos hasta Gs. 1.000.000 por evento', '365 días']
      ], nota: 'A cargo del beneficiario: sangre para transfusión, osteosíntesis, prótesis, fajas y mallas, y patologías congénitas, crónicas o preexistentes.' },
      { t: 'Maternidad', filas: [
        ['Parto normal o cesárea (titular o cónyuge)', 'Internación hasta 2 días (normal) o 3 días (cesárea) · luminoterapia, cuna térmica, carpa de oxígeno y nursery hasta 3 días · medicamentos hasta Gs. 1.000.000', '365 días']
      ], nota: 'El recién nacido debe inscribirse como beneficiario dentro de los 7 días.' }
    ],
    req: REQ_GEN,
    cond: [
      'Internaciones, maternidad y terapia intensiva, exclusivamente en el ' + SB + ' (Alejandro Ravizza 263, Asunción).',
      'Los servicios se prestan con profesionales y prestadores habilitados por SIME, según la guía de prestadores vigente.',
      'Si una urgencia termina en internación, hay que comunicarlo a SIME en el plazo establecido.',
      'Toda patología crónica detectada en el primer año puede considerarse preexistente, salvo estudios previos al contrato que demuestren lo contrario.'
    ],
    excl: [
      'Todo lo que no figura expresamente como cubierto, y lo que supera topes, días o cantidades.',
      'Preexistencias, enfermedades congénitas o crónicas, salvo cobertura expresa.',
      'Tratamientos estéticos, fertilidad, cardiocirugía, trasplantes, diálisis y alta complejidad no incluida.',
      'Psiquiatría y terapias de rehabilitación no contempladas; certificados médicos.'
    ],
    dudas: []
  };

  var vidaPlus = JSON.parse(JSON.stringify(vida));
  vidaPlus.fuente = 'Plan VIDA PLUS · Material de consulta del beneficiario (SIME S.A.)';
  vidaPlus.cov.consultas[1] = 'Clínica médica ilimitada y 33 especialidades con topes mayores que el Plan Vida. Vigencia inmediata.';
  vidaPlus.cov.estudios[1] = 'Suma resonancia magnética, tomografía multislice, densitometría y ortopantomografía; más radiografías y ecografías por año.';
  vidaPlus.cov.urgencias[1] = 'Ilimitadas en el ' + SB + '; hasta 7 por año por grupo familiar en otros sanatorios habilitados.';
  vidaPlus.cov.internacion[1] = 'Clínica a los 150 días (20 días/año), quirúrgica a los 180/300 días (15 días/año), hasta 3 cirugías por año y terapia intensiva hasta 7 días.';
  var vp = vidaPlus.grupos;
  vp[0].filas[2][1] = 'Hasta 5 consultas por mes del conjunto, por beneficiario';
  vp[0].filas[3][1] = 'Hasta 4 consultas por año, por beneficiario';
  vp[1].filas[0][1] = 'Ilimitadas · sala u observación hasta 4 h · medicamentos y descartables hasta Gs. 150.000 por evento';
  vp[1].filas[1][1] = 'Hasta 7 por año por grupo familiar · observación hasta 2 h · hasta Gs. 100.000 por evento';
  vp[1].filas[2][1] = 'Una vez cada 24 h · hasta Gs. 150.000 por evento';
  vp[1].filas[3][1] = 'Hasta 10 por beneficiario por año · oxígeno hasta Gs. 50.000';
  vp[1].filas[5] = ['Primeros auxilios y procedimientos menores (suma uña encarnada, lipoma y absceso anorrectal)', 'Hasta 7 por año por grupo familiar en el ' + SB + ' · hasta 3 en otros sanatorios', '60 días'];
  vp[2].filas = [
    ['Laboratorio de rutina', 'Hasta 3 por determinación · máximo 60 por año, por beneficiario', 'Inmediata'],
    ['Radiografías simples', 'Hasta 12 por año por grupo familiar · hasta 3 posiciones', 'Inmediata'],
    ['Laboratorio complementario o especializado', 'Por confirmar (ver aclaración)', '90 días'],
    ['Ecografías', 'Hasta 12 por año por grupo familiar', '90 a 120 días'],
    ['Electrocardiograma', '3 por año por grupo familiar', '60 días'],
    ['Anatomía patológica, audiometría, ecocardiograma Doppler, impedanciometría, PAP y colposcopía, timpanometría', '2 por año por grupo familiar', '60 días'],
    ['Mamografía bilateral', '1 por año por grupo familiar', '60 días'],
    ['Espirometría', '1 por año por grupo familiar', '90 días'],
    ['Holter / MAPA', '2 por año por grupo familiar', '90 días'],
    ['Electroencefalograma, ergometría', '2 por año por grupo familiar', '120 días'],
    ['Tomografía multislice', '2 por año por grupo familiar', '180 días'],
    ['Densitometría ósea, ortopantomografía digital', '1 por año por grupo familiar', '180 días'],
    ['Endoscopía digestiva alta y baja', '1 por año por grupo familiar · medicamentos y descartables hasta Gs. 200.000', '180 días'],
    ['Resonancia magnética', '1 por año por grupo familiar', '210 días'],
    ['Ecografías prenatales (titular o cónyuge)', 'Obstétrica pélvica 3 por embarazo; transvaginal, morfológica, marcadores cromosómicos, monitoreo fetal y perfil biofísico 1 por embarazo', '90 días'],
    ['Fisioterapia ambulatoria (motora o respiratoria)', 'Hasta 12 sesiones por año por grupo familiar', '90 días']
  ];
  vp[3].filas = [
    ['Internación clínica (habitación privada) en el ' + SB, '20 días por año por grupo familiar · hasta 5 por evento · medicamentos hasta Gs. 1.500.000 por evento', '150 días (eventos agudos)'],
    ['Internación quirúrgica en el ' + SB, '15 días por año por grupo familiar · hasta 5 por evento · medicamentos hasta Gs. 1.500.000 por evento', '180 días agudas · 300 días programadas'],
    ['Cirugías del listado (incluye apendicectomía y colecistectomía por videolaparoscopía, 1 por año)', 'Hasta 3 del conjunto por año por grupo familiar', '180 / 300 días'],
    ['Terapia intensiva (adultos y niños mayores de 30 días)', 'Hasta 7 días por año por grupo familiar · medicamentos hasta Gs. 1.500.000 por evento', '365 días']
  ];
  vp[4].filas[0][1] = 'Internación hasta 2 días (normal) o 3 días (cesárea) · luminoterapia, cuna térmica, carpa de oxígeno y nursery hasta 3 días · medicamentos hasta Gs. 1.500.000';
  vidaPlus.dudas = [
    'Laboratorio complementario: el documento dice «hasta dos (3) veces por determinación» y «setenta (90) determinaciones». Falta que SIME confirme el número correcto.',
    'Primeros auxilios en otros sanatorios: el documento dice «Gs. 100.000 (cincuenta mil guaraníes)». Falta confirmar el monto.'
  ];

  var dorado = {
    fuente: 'Plan Dorado · Anexo de coberturas (SIME S.A.)',
    desc: 'Consultas mayormente ilimitadas, urgencias sin límite, laboratorio ilimitado, internación clínica y quirúrgica y terapia intensiva en el ' + SB + '.',
    cov: {
      consultas: ['inc', '13 especialidades: la mayoría ilimitadas (con ticket moderador); cardiología, neurología y oftalmología hasta 5 por año. Inmediata.'],
      estudios: ['inc', 'Laboratorio ilimitado e inmediato, hasta 30 radiografías por año, y ecografías, estudios especializados y complejos con topes anuales.'],
      urgencias: ['inc', 'Sin límite y con vigencia inmediata. Medicamentos y descartables, a cargo del asociado.'],
      internacion: ['inc', 'Clínica y quirúrgica hasta 10 días por año y terapia intensiva hasta 7 días por año. Medicamentos y descartables, a cargo del asociado.'],
      maternidad: ['ni', 'El anexo del plan no la menciona.'],
      odontologia: ['ni', 'El anexo del plan no la menciona.']
    },
    grupos: [
      { t: 'Consultas médicas', filas: [
        ['Clínica médica, Cirugía general, Geriatría, Ginecología, Neumología, Otorrinolaringología, Reumatología, Traumatología, Urología', 'Ilimitadas (con ticket moderador)', 'Inmediata'],
        ['Gastroenterología', 'Por orden de llegada, en el ' + SB + ' o lugares habilitados', 'Inmediata'],
        ['Cardiología, Neurología, Oftalmología', 'Hasta 5 por año, previa visación', 'Inmediata']
      ] },
      { t: 'Urgencias y otros servicios', filas: [
        ['Urgencias (presión, aplicaciones, sondas, curaciones, nebulización, extracción de cuerpo extraño y otros)', 'Sin límite · sala o recuperación hasta 6 h', 'Inmediata'],
        ['Ambulancia (Asunción y Gran Asunción)', '2 servicios por año', '60 días'],
        ['Fisioterapia respiratoria y motora', '10 sesiones por año por beneficiario', '60 días']
      ], nota: 'Medicamentos, descartables y uso de equipos, a cargo del asociado. La atención médica a domicilio es a cargo del asegurado.' },
      { t: 'Estudios y análisis', filas: [
        ['Laboratorio (hemograma, glucosa, perfiles hepático, lipídico y tiroideo, cultivos y otros del anexo)', 'Ilimitado', 'Inmediata'],
        ['Radiografías simples', 'Hasta 30 por año · hasta 3 posiciones', 'Inmediata'],
        ['Ecografías (abdominal, ginecológica, mamas, partes blandas, próstata, testicular, tiroides, transvaginal)', 'Hasta 3 por año', '60 días'],
        ['Estudios especializados (ECG, Holter, ecocardiograma, ergometría, mamografía, PAP, tomografía y otros)', 'Hasta 6 por año por beneficiario · honorarios y uso de sala', '180 días'],
        ['Estudios complejos (colonoscopía, endoscopía alta, resonancia magnética, cistoscopía, densitometría, Doppler)', 'Hasta 4 por año', '180 días']
      ], nota: 'Contrastes, medicamentos, descartables, uso de equipos y honorarios de anestesista, a cargo del asociado.' },
      { t: 'Internación y cirugías', filas: [
        ['Internación clínica en el ' + SB, '10 días por año · 1 interconsulta por evento', '120 días'],
        ['Internación quirúrgica en el ' + SB, '10 días por año · derecho operatorio y honorarios del equipo quirúrgico', '90 días urgencias · 240 días programadas'],
        ['Cirugías del listado (cirugía general, ginecología, mastología, ORL)', 'Según el anexo', '90 / 240 días'],
        ['Oftalmología, urología y traumatología del listado', '50 % de honorarios médicos', '90 / 240 días'],
        ['Oncología (tumores sólidos)', 'Gastos sanatoriales del primer y único evento', '90 / 240 días'],
        ['Terapia intensiva', 'Hasta 7 días por año', '240 días']
      ], nota: 'Medicamentos, descartables, transfusionista y equipos de cada especialidad, a cargo del asociado. La diferencia por videolaparoscopía, a cargo del paciente. Los procedimientos no listados cubren pensión sanatorial y derecho operatorio.' }
    ],
    req: REQ_GEN.concat(['Turno previo cuando corresponda y ticket moderador para las consultas.']),
    cond: [
      'Las coberturas son personales y anuales; algunas son por grupo familiar.',
      'No se transfieren entre personas ni se acumulan de un contrato a otro.',
      'Estudios en el ' + SB + ' de lunes a viernes de 06:30 a 17:30 y sábados de 06:30 a 10:00, y en los centros habilitados.'
    ],
    excl: [
      'Medicamentos y descartables en urgencias, internación y terapia intensiva.',
      'Honorarios del transfusionista y uso de equipos propios de cada especialidad.',
      'Recargos fuera de hora y equipos portátiles en internación.'
    ],
    dudas: []
  };

  var doradoPlus = JSON.parse(JSON.stringify(dorado));
  doradoPlus.fuente = 'Plan Dorado Plus · Anexo de coberturas (SIME S.A.)';
  doradoPlus.desc = 'Más especialidades y más días de internación que el Plan Dorado, con estudios en el ' + SB + ' las 24 horas.';
  doradoPlus.cov.consultas[1] = '16 especialidades: la mayoría ilimitadas (con ticket moderador); dermatología, endocrinología, nefrología, neurología y oftalmología hasta 10 por año. Inmediata.';
  doradoPlus.cov.estudios[1] = 'Laboratorio ilimitado e inmediato, hasta 30 radiografías por año, y más ecografías, estudios especializados y complejos que el Plan Dorado.';
  doradoPlus.cov.internacion[1] = 'Clínica y quirúrgica hasta 20 días por año y terapia intensiva hasta 10 días por año, con carencias más cortas. Medicamentos y descartables, a cargo del asociado.';
  var dp = doradoPlus.grupos;
  dp[0].filas = [
    ['Clínica médica, Cardiología, Cirugía general, Gastroenterología, Geriatría, Ginecología, Neumología, Otorrinolaringología, Reumatología, Traumatología, Urología', 'Ilimitadas (con ticket moderador)', 'Inmediata'],
    ['Dermatología, Endocrinología, Nefrología, Neurología, Oftalmología', 'Hasta 10 por año, previa visación', 'Inmediata']
  ];
  dp[1].filas[1] = ['Ambulancia (Asunción y Gran Asunción)', '5 servicios por año', '30 días'];
  dp[1].filas[2] = ['Fisioterapia respiratoria y motora', '20 sesiones por año por beneficiario', '60 días'];
  dp[2].filas = [
    ['Laboratorio (suma cultivos, Coombs, proteinograma, influenza y otros)', 'Ilimitado · en el ' + SB + ' las 24 h', 'Inmediata'],
    ['Radiografías simples (suma colangiografía intra y postoperatoria)', 'Hasta 30 por año · hasta 3 posiciones', 'Inmediata'],
    ['Ecografías', 'Hasta 5 por año', '30 días'],
    ['Estudios especializados (suma espirometría, pielografía, histerosalpingografía)', 'Hasta 10 por año por beneficiario', '90 días'],
    ['Estudios complejos (colonoscopía, endoscopía, resonancia, cistoscopía, densitometría, Doppler)', 'Hasta 6 por año', '90 días']
  ];
  dp[3].filas = [
    ['Internación clínica en el ' + SB, '20 días por año · 2 interconsultas por evento · transfusionista hasta 2 por evento', '60 días'],
    ['Internación quirúrgica en el ' + SB, '20 días por año · transfusionista hasta 2 por evento', '30 días urgencias · 120 días programadas'],
    ['Cirugías del listado (suma apendicectomía y colecistectomía por videolaparoscopía, colectomía, endometriosis, nefrectomía, artroscopía y otras)', 'Según el anexo', '30 / 120 días'],
    ['Oftalmología (incluye facoemulsificación, sin lente intraocular), flebología, urología y traumatología del listado', '50 % de honorarios médicos', '30 / 120 días'],
    ['Oncología (tumores sólidos)', 'Gastos sanatoriales y estudios complementarios del primer y único evento', '30 / 120 días'],
    ['Terapia intensiva', 'Hasta 10 días por año · 2 interconsultas por internación', '120 días']
  ];
  dp[3].nota = 'Medicamentos, descartables, provisión de sangre y equipos de cada especialidad, a cargo del asociado. Los procedimientos no listados cubren pensión sanatorial y derecho operatorio.';
  doradoPlus.cond[2] = 'Estudios de laboratorio en el ' + SB + ' las 24 horas, los 365 días, y en los centros habilitados.';
  doradoPlus.excl = ['Medicamentos y descartables en urgencias, internación y terapia intensiva.', 'Provisión de sangre para transfusión y uso de equipos propios de cada especialidad.', 'Honorarios médicos en oncología.'];

  var azul = {
    fuente: 'Plan Azul · Plan de Cobertura Especializada en Salud Prostática (SIME S.A.)',
    para: 'Personas de 40 a 75 años, para el abordaje de patologías prostáticas.',
    desc: 'Cobertura integral del 100 % para patologías prostáticas en el ' + SB + ': consultas urológicas, chequeo, estudios, biopsia por fusión y cirugía con láser o robot.',
    cov: {
      consultas: ['inc', 'Consulta urológica especializada al 100 %, 4 por año (ampliables por indicación clínica). Inmediata.'],
      estudios: ['inc', 'Chequeo urológico funcional (inmediato), urodinamia y resonancia multiparamétrica de próstata (180 días), biopsia por fusión ARTEMIS (270 días).'],
      urgencias: ['no', 'El plan cubre solo las prestaciones de su tabla, todas relacionadas con la próstata.'],
      internacion: ['inc', 'Cirugía HoLEP o prostatectomía robótica REVO-i (evento único, 365 días) e internación postoperatoria hasta 10 días por año.'],
      maternidad: ['no', 'Fuera del alcance del plan.'],
      odontologia: ['no', 'Fuera del alcance del plan.']
    },
    grupos: [
      { t: 'Consultas y chequeo', filas: [
        ['Consulta urológica especializada', '100 % · 4 por año, ampliables según indicación clínica', 'Inmediata'],
        ['Chequeo urológico funcional (uroflujometría, ecografía renovesical y prostática, evaluación clínica)', '1 por año', 'Inmediata'],
        ['Teleconsultas de seguimiento posbiopsia o poscirugía', 'Según indicación clínica', 'Según la cirugía']
      ] },
      { t: 'Estudios y biopsia', filas: [
        ['Urodinamia completa', '1 por año', '180 días'],
        ['Resonancia magnética multiparamétrica de próstata (sistema ARTEMIS de fusión)', '1 por año', '180 días'],
        ['Biopsia prostática por fusión ARTEMIS (honorarios, insumos, pensión)', '1 por año', '270 días'],
        ['Evaluación prequirúrgica (laboratorio, ECG, radiografía de tórax, evaluación clínica)', '2 por año', 'Según la cirugía']
      ] },
      { t: 'Cirugía e internación', filas: [
        ['HoLEP: enucleación con láser Holmium', 'Evento único · requiere auditoría preoperatoria', '365 días'],
        ['Prostatectomía robótica REVO-i', 'Evento único · requiere auditoría médica y técnica', '365 días'],
        ['Internación postoperatoria', 'Hasta 10 días por año · medicamentos y descartables hasta Gs. 5.000.000', 'Según la cirugía'],
        ['Interconsultas en internación', 'Hasta 2 especialidades por evento · 2 por año', 'Según la cirugía'],
        ['Ambulancia (traslado a otro centro por indicación médica)', '1 por año', 'Según la cirugía']
      ] }
    ],
    req: [
      'Declaración jurada de salud al suscribirse.',
      'Documento correspondiente para acceder a la red de prestadores.',
      'Consulta previa con SIME ante cualquier duda sobre la cobertura de un procedimiento.'
    ],
    cond: [
      'Todas las prestaciones se brindan en el ' + SB + ', con cobertura del 100 % y sin copago.',
      'Renovación anual; la cuota puede ajustarse al tramo de edad en cada renovación.',
      'La vigencia empieza con la acreditación del primer pago.',
      'También pueden contratarlo afiliados de otras prepagas (cirugías, biopsia, consultas y seguimiento según la tabla 1.1 del plan).'
    ],
    excl: [
      'Un diagnóstico previo de cáncer de próstata, indicación quirúrgica, biopsia maligna o sospechosa, seguimiento activo o tratamiento hormonal, quimio o radioterapia excluye la cirugía correspondiente.',
      'La omisión o falsedad en la declaración jurada permite rechazar la cobertura y rescindir el contrato.',
      'Todo lo que no figura en la tabla de cobertura.'
    ],
    dudas: ['El documento remite a la «tabla de cobertura del artículo 7», pero la tabla está en el punto 1: es una referencia a corregir en el documento.']
  };

  return { vida: vida, 'vida-plus': vidaPlus, dorado: dorado, 'dorado-plus': doradoPlus, azul: azul };
})();
