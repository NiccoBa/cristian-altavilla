// [EDITAR] congresos y conferencias, agrupados por país (el primero es el origen de los arcos del mapa)
const CONGRESOS = [
  {
    "id": "argentina",
    "ciudad": [
      "Argentina",
      "Argentina"
    ],
    "pais": [
      "21 ciudades",
      "21 cities"
    ],
    "bandera": "ar",
    "lat": -31.42,
    "lon": -64.18,
    "tipo": [
      "63 congresos",
      "63 conferences"
    ],
    "items": [
      [
        "2025 · Salta",
        "2025 · Salta",
        "25 Seminario Internacional de Tributación Local (FEIT y UCASAL)",
        "25 Seminario Internacional de Tributación Local (FEIT y UCASAL)",
        "Expositor en Mesa de debate: “El federalismo: ¿problema o solución?” · Presencial",
        "Expositor en Mesa de debate: “El federalismo: ¿problema o solución?” · In person"
      ],
      [
        "2025 · Misiones",
        "2025 · Misiones",
        "Ciclo de Capacitación sobre Derecho Constitucional - Módulo 3 (Poder Judicial de Misiones)",
        "Ciclo de Capacitación sobre Derecho Constitucional - Módulo 3 (Poder Judicial de Misiones)",
        "“Análisis de fallos recientes de la Corte Suprema de Justicia de la Nación” · Virtual",
        "“Análisis de fallos recientes de la Corte Suprema de Justicia de la Nación” · Online"
      ],
      [
        "2025 · Rosario",
        "2025 · Rosario",
        "Jornada “La Reforma Constitucional y los Municipios” (Colegio de Abogados de Rosario)",
        "Jornada “La Reforma Constitucional y los Municipios” (Colegio de Abogados de Rosario)",
        "“Coparticipación y Distribución impuesto Provincia – Municipio” · Presencial",
        "“Coparticipación y Distribución impuesto Provincia – Municipio” · In person"
      ],
      [
        "2024 · Santa Fe",
        "2024 · Santa Fe",
        "XXVII Seminario de Federalismo Fiscal (UNL)",
        "XXVII Seminario de Federalismo Fiscal (UNL)",
        "“Derecho intrafederal y los nuevos estándares en las relaciones fiscales intergubernamentales en el federalismo argentino. Un análisis a 30 años de la reforma a la Constitución Nacional (1994-2024)” · Presencial",
        "“Derecho intrafederal y los nuevos estándares en las relaciones fiscales intergubernamentales en el federalismo argentino. Un análisis a 30 años de la reforma a la Constitución Nacional (1994-2024)” · In person"
      ],
      [
        "2023 · San Miguel de Tucumán",
        "2023 · San Miguel de Tucumán",
        "Tercer encuentro anual de ICON•S Argentina: “A 40 años de la recuperación democrática...” (UNT)",
        "Tercer encuentro anual de ICON•S Argentina: “A 40 años de la recuperación democrática...” (UNT)",
        "“Democracia y Derechos Humanos en Argentina a 40 Años de la Restauración Democrática (1983-2023). La Recepción Constitucional e Internacional de la Democracia y su Intervinculación con los Derechos Humanos” · Presencial",
        "“Democracia y Derechos Humanos en Argentina a 40 Años de la Restauración Democrática (1983-2023). La Recepción Constitucional e Internacional de la Democracia y su Intervinculación con los Derechos Humanos” · In person"
      ],
      [
        "2023 · Mendoza",
        "2023 · Mendoza",
        "XXVI Seminario de Federalismo Fiscal (Universidad de Mendoza)",
        "XXVI Seminario de Federalismo Fiscal (Universidad de Mendoza)",
        "“Unidad y diversidad. Un análisis de la desigualdad regional en los países federales europeos y latinoamericanos a través del sistema de equiparación desde una perspectiva constitucional y fiscal” · Presencial",
        "“Unidad y diversidad. Un análisis de la desigualdad regional en los países federales europeos y latinoamericanos a través del sistema de equiparación desde una perspectiva constitucional y fiscal” · In person"
      ],
      [
        "2022 · La Plata",
        "2022 · La Plata",
        "XXV Seminario de Federalismo Fiscal (UNLP)",
        "XXV Seminario de Federalismo Fiscal (UNLP)",
        "“Federalismo fiscal y desigualdad interregional en Argentina” · Presencial",
        "“Federalismo fiscal y desigualdad interregional en Argentina” · In person"
      ],
      [
        "2021 · Rosario",
        "2021 · Rosario",
        "XV Congreso Nacional de Ciencia Política (SAAP) y VII Congreso Internacional sobre Democracia",
        "XV Congreso Nacional de Ciencia Política (SAAP) y VII Congreso Internacional sobre Democracia",
        "“Políticas públicas en gobiernos multinivel. Un análisis de la desigualdad interregional en Argentina (1990-2020)” · Presencial",
        "“Políticas públicas en gobiernos multinivel. Un análisis de la desigualdad interregional en Argentina (1990-2020)” · In person"
      ],
      [
        "2021 · Buenos Aires",
        "2021 · Buenos Aires",
        "Jornada organizada por Facultad de Derecho UBA y Observatorio de Derecho Penal Tributario",
        "Jornada organizada por Facultad de Derecho UBA y Observatorio de Derecho Penal Tributario",
        "“Reformulando el federalismo en Argentina. Perspectivas en materia tributaria y financiera. A propósito de los últimos fallos de la Corte Suprema de Justicia” · Virtual",
        "“Reformulando el federalismo en Argentina. Perspectivas en materia tributaria y financiera. A propósito de los últimos fallos de la Corte Suprema de Justicia” · Online"
      ],
      [
        "2021 · Córdoba",
        "2021 · Córdoba",
        "Ciclo de Conferencias de Actualización en Derecho Público (Facultad de Derecho - UNC)",
        "Ciclo de Conferencias de Actualización en Derecho Público (Facultad de Derecho - UNC)",
        "“Coordinación intergubernamental y federalismo en pandemia. Análisis constitucional y jurisprudencial” · Virtual",
        "“Coordinación intergubernamental y federalismo en pandemia. Análisis constitucional y jurisprudencial” · Online"
      ],
      [
        "2021 · Córdoba",
        "2021 · Córdoba",
        "Evento organizado por Secretaría de Graduados, Facultad de Derecho UNC",
        "Evento organizado por Secretaría de Graduados, Facultad de Derecho UNC",
        "“Federalismo y Pandemia” · Virtual",
        "“Federalismo y Pandemia” · Online"
      ],
      [
        "2020 · Concepción del Uruguay",
        "2020 · Concepción del Uruguay",
        "Jornada de Divulgación Científica “Año del Bicentenario de la fundación de la República de Entre Ríos – 1820/2020” (UCU)",
        "Jornada de Divulgación Científica “Año del Bicentenario de la fundación de la República de Entre Ríos – 1820/2020” (UCU)",
        "“Origen y desarrollo del federalismo argentino y su contexto histórico en 1820” · Virtual",
        "“Origen y desarrollo del federalismo argentino y su contexto histórico en 1820” · Online"
      ],
      [
        "2020 · Tierra del Fuego",
        "2020 · Tierra del Fuego",
        "Evento organizado por UNTDF / IDEI / ICSE / Asociación Argentina de Justicia Constitucional",
        "Evento organizado por UNTDF / IDEI / ICSE / Asociación Argentina de Justicia Constitucional",
        "“Autonomía Municipal y desarrollo local: los desafíos de la coparticipación y el entramado federal” · Virtual",
        "“Autonomía Municipal y desarrollo local: los desafíos de la coparticipación y el entramado federal” · Online"
      ],
      [
        "2020 · Córdoba",
        "2020 · Córdoba",
        "Conferencia: “El poder de policía de emergencia de los Municipios en la pandemia del COVID- 19...” (Universidad Siglo 21)",
        "Conferencia: “El poder de policía de emergencia de los Municipios en la pandemia del COVID- 19...” (Universidad Siglo 21)",
        "“El Poder Tributario municipal en la emergencia sanitaria del COVID-19” · Virtual",
        "“El Poder Tributario municipal en la emergencia sanitaria del COVID-19” · Online"
      ],
      [
        "2020 · Salta",
        "2020 · Salta",
        "XXIII Seminario de Federalismo Fiscal (UCASAL)",
        "XXIII Seminario de Federalismo Fiscal (UCASAL)",
        "“Federalismo fiscal y desigualdad social en Argentina y Brasil. Análisis comparativo de políticas sociales básicas (Educación, salud y asistencia social) en contextos multinivel” · Virtual",
        "“Federalismo fiscal y desigualdad social en Argentina y Brasil. Análisis comparativo de políticas sociales básicas (Educación, salud y asistencia social) en contextos multinivel” · Online"
      ],
      [
        "2020 · Córdoba",
        "2020 · Córdoba",
        "Conferencia internacional (Universidad Siglo 21)",
        "Conferencia internacional (Universidad Siglo 21)",
        "“Hiperpresidencialismo latinoamericano en tiempos de pandemia. Los poderes presidenciales y el rol de los parlamentos” · Virtual",
        "“Hiperpresidencialismo latinoamericano en tiempos de pandemia. Los poderes presidenciales y el rol de los parlamentos” · Online"
      ],
      [
        "2020 · Buenos Aires",
        "2020 · Buenos Aires",
        "Sesión inaugural del Instituto de Filosofía Política e Historia de las Ideas Políticas (Academia Nacional de Ciencias Morales y Políticas)",
        "Sesión inaugural del Instituto de Filosofía Política e Historia de las Ideas Políticas (Academia Nacional de Ciencias Morales y Políticas)",
        "“Calidad Institucional de la Democracia Argentina a nivel provincial” · Virtual",
        "“Calidad Institucional de la Democracia Argentina a nivel provincial” · Online"
      ],
      [
        "2019 · San Luis",
        "2019 · San Luis",
        "II Jornadas Provinciales de Derecho Público Provincial y Municipal Puntanas (Universidad Siglo 21)",
        "II Jornadas Provinciales de Derecho Público Provincial y Municipal Puntanas (Universidad Siglo 21)",
        "“El constitucionalismo social en las Constituciones provinciales de 1949” · Presencial",
        "“El constitucionalismo social en las Constituciones provinciales de 1949” · In person"
      ],
      [
        "2019 · Córdoba",
        "2019 · Córdoba",
        "XXIV Encuentro de Profesores de Derecho Constitucional (AADC - UNC)",
        "XXIV Encuentro de Profesores de Derecho Constitucional (AADC - UNC)",
        "“Derecho Intrafederal y Relaciones Intergubernamentales en el Federalismo Argentino a 25 años de la reforma constitucional (1994- 2019)” · Presencial",
        "“Derecho Intrafederal y Relaciones Intergubernamentales en el Federalismo Argentino a 25 años de la reforma constitucional (1994- 2019)” · In person"
      ],
      [
        "2019 · Córdoba",
        "2019 · Córdoba",
        "XV Congreso Nacional de Derecho Político: “Política y Derecho en la Encrucijada. Problemas y Perspectivas” (AADP - UNC)",
        "XV Congreso Nacional de Derecho Político: “Política y Derecho en la Encrucijada. Problemas y Perspectivas” (AADP - UNC)",
        "“Gobiernos multinivel y distribución de competencias en España y Argentina desde una perspectiva comparada” · Presencial",
        "“Gobiernos multinivel y distribución de competencias en España y Argentina desde una perspectiva comparada” · In person"
      ],
      [
        "2019 · Buenos Aires",
        "2019 · Buenos Aires",
        "XIV Congreso Iberoamericano de Derecho Constitucional (UBA)",
        "XIV Congreso Iberoamericano de Derecho Constitucional (UBA)",
        "“El nuevo «pactismo fiscal» en el Federalismo Argentino en la era Macri” · Presencial",
        "“El nuevo «pactismo fiscal» en el Federalismo Argentino en la era Macri” · In person"
      ],
      [
        "2019 · Buenos Aires",
        "2019 · Buenos Aires",
        "V Encuentro Latinoamericano de Investigadores en Ciencias Jurídicas y Económicas (Universidad Maimónides)",
        "V Encuentro Latinoamericano de Investigadores en Ciencias Jurídicas y Económicas (Universidad Maimónides)",
        "“Federalismo Fiscal, Gobierno Multinivel y Políticas Públicas en Argentina” · Presencial",
        "“Federalismo Fiscal, Gobierno Multinivel y Políticas Públicas en Argentina” · In person"
      ],
      [
        "2018 · Córdoba",
        "2018 · Córdoba",
        "VII Jornadas de Jóvenes Investigadores (CIJS - UNC)",
        "VII Jornadas de Jóvenes Investigadores (CIJS - UNC)",
        "“Descentralización, desigualdad y políticas sociales. Un análisis de las Relaciones Intergubernamentales en Argentina (2003-2018)” · Presencial",
        "“Descentralización, desigualdad y políticas sociales. Un análisis de las Relaciones Intergubernamentales en Argentina (2003-2018)” · In person"
      ],
      [
        "2018 · San Luis",
        "2018 · San Luis",
        "IV Encuentro Nacional y II Jornada Internacional de Jueces de Paz y Faltas “Primer Eslabón de la Justicia”",
        "IV Encuentro Nacional y II Jornada Internacional de Jueces de Paz y Faltas “Primer Eslabón de la Justicia”",
        "“Justicia de Paz en Argentina. Origen, evolución y algunas consideraciones sobre su rol en la actualidad” · Presencial",
        "“Justicia de Paz en Argentina. Origen, evolución y algunas consideraciones sobre su rol en la actualidad” · In person"
      ],
      [
        "2018 · Rosario",
        "2018 · Rosario",
        "XIII Congreso Nacional y VI Congreso Internacional Sobre Democracia (UNR)",
        "XIII Congreso Nacional y VI Congreso Internacional Sobre Democracia (UNR)",
        "1) “El Derecho al Acceso a la Información como Derecho Humano. Una consideración sobre su recepción legislativa en Argentina desde una perspectiva comparada a nivel federal y subnacional” 2) “Relaciones Fiscales Intergubernamentales en el Federalismo Argentino: El Nuevo «Consenso Fiscal»” · Presencial",
        "1) “El Derecho al Acceso a la Información como Derecho Humano. Una consideración sobre su recepción legislativa en Argentina desde una perspectiva comparada a nivel federal y subnacional” 2) “Relaciones Fiscales Intergubernamentales en el Federalismo Argentino: El Nuevo «Consenso Fiscal»” · In person"
      ],
      [
        "2018 · Córdoba",
        "2018 · Córdoba",
        "Jornadas Preparatorias de las XLIV Jornadas Nacionales de Derecho Administrativo (AADA / FORAJAD / Siglo 21)",
        "Jornadas Preparatorias de las XLIV Jornadas Nacionales de Derecho Administrativo (AADA / FORAJAD / Siglo 21)",
        "“El derecho al acceso a la información pública en las provincias argentinas” · Presencial",
        "“El derecho al acceso a la información pública en las provincias argentinas” · In person"
      ],
      [
        "2018 · Rosario",
        "2018 · Rosario",
        "21° Seminario de Federalismo Fiscal (UNR / UBA / UNC / UNLP / Austral / Di Tella)",
        "21° Seminario de Federalismo Fiscal (UNR / UBA / UNC / UNLP / Austral / Di Tella)",
        "“Cambios y Continuidades en las Relaciones Intergubernamentales en Argentina. Un análisis del Nuevo «Consenso Fiscal» de 2017 en perspectiva comparada” · Presencial",
        "“Cambios y Continuidades en las Relaciones Intergubernamentales en Argentina. Un análisis del Nuevo «Consenso Fiscal» de 2017 en perspectiva comparada” · In person"
      ],
      [
        "2018 · Córdoba",
        "2018 · Córdoba",
        "Jornada de Derecho Político (Facultad de Derecho - UNC)",
        "Jornada de Derecho Político (Facultad de Derecho - UNC)",
        "“Reforma y Contrarreforma Religiosa” · Presencial",
        "“Reforma y Contrarreforma Religiosa” · In person"
      ],
      [
        "2017 · Villa Mercedes",
        "2017 · Villa Mercedes",
        "I Jornadas Provinciales de Derecho Público Provincial y Municipal: “30° Aniversario de la reforma Constitucional de la provincia de San Luis” (UNSL)",
        "I Jornadas Provinciales de Derecho Público Provincial y Municipal: “30° Aniversario de la reforma Constitucional de la provincia de San Luis” (UNSL)",
        "“El Régimen Municipal y la autonomía local en la reforma de 1987” · Presencial",
        "“El Régimen Municipal y la autonomía local en la reforma de 1987” · In person"
      ],
      [
        "2017 · Córdoba",
        "2017 · Córdoba",
        "VIII Simposio de Ética y Filosofía Política (UNC)",
        "VIII Simposio de Ética y Filosofía Política (UNC)",
        "“El problema del oportunismo en una estructura de governance federal” · Presencial",
        "“El problema del oportunismo en una estructura de governance federal” · In person"
      ],
      [
        "2017 · Santa Rosa",
        "2017 · Santa Rosa",
        "I Workshop Nacional en Teoría Constitucional (UNLPam)",
        "I Workshop Nacional en Teoría Constitucional (UNLPam)",
        "“Descentralización política y centralización fiscal tras la Reforma Constitucional de 1994” · Presencial",
        "“Descentralización política y centralización fiscal tras la Reforma Constitucional de 1994” · In person"
      ],
      [
        "2017 · San Luis",
        "2017 · San Luis",
        "IV Congreso Latinoamericano de Arte, Educación, Comunicación y Discurso (UNSL)",
        "IV Congreso Latinoamericano de Arte, Educación, Comunicación y Discurso (UNSL)",
        "“Los derechos sociales y de tercera generación en el derecho constitucional provincial Argentino. Un análisis de los derechos sobre arte y educación en la Constitución de la provincia de San Luis a treinta años de su reforma” · Presencial",
        "“Los derechos sociales y de tercera generación en el derecho constitucional provincial Argentino. Un análisis de los derechos sobre arte y educación en la Constitución de la provincia de San Luis a treinta años de su reforma” · In person"
      ],
      [
        "2016 · Córdoba",
        "2016 · Córdoba",
        "III Jornadas en Teoría e Historia Constitucional: “El Constitucionalismo Sudamericano en Debate” (CIJS - UNC)",
        "III Jornadas en Teoría e Historia Constitucional: “El Constitucionalismo Sudamericano en Debate” (CIJS - UNC)",
        "“Reformas Constitucionales Provinciales. Un análisis en retrospectiva de los resultados alcanzados” · Presencial",
        "“Reformas Constitucionales Provinciales. Un análisis en retrospectiva de los resultados alcanzados” · In person"
      ],
      [
        "2016 · La Rioja",
        "2016 · La Rioja",
        "V Encuentro Nacional de Estudiantes de Derecho (ENED)",
        "V Encuentro Nacional de Estudiantes de Derecho (ENED)",
        "“Las reformas políticas y Constitucionales en las provincias argentinas a treinta y tres años del retorno de la democracia. Análisis, resultados alcanzados y propuestas” · Presencial",
        "“Las reformas políticas y Constitucionales en las provincias argentinas a treinta y tres años del retorno de la democracia. Análisis, resultados alcanzados y propuestas” · In person"
      ],
      [
        "2016 · Rosario",
        "2016 · Rosario",
        "XIII Congreso Nacional de Derecho Político: “La Política y el Derecho en el Bicentenario de la Independencia...” (AADP)",
        "XIII Congreso Nacional de Derecho Político: “La Política y el Derecho en el Bicentenario de la Independencia...” (AADP)",
        "“La reelección en el sistema político subnacional en Argentina. Un análisis en perspectiva comparada de la reelección en las provincias argentinas” · Presencial",
        "“La reelección en el sistema político subnacional en Argentina. Un análisis en perspectiva comparada de la reelección en las provincias argentinas” · In person"
      ],
      [
        "2015 · Mendoza",
        "2015 · Mendoza",
        "XII Congreso Nacional de Ciencia Política: “La política en balance. Debates y desafíos regionales” (SAAP)",
        "XII Congreso Nacional de Ciencia Política: “La política en balance. Debates y desafíos regionales” (SAAP)",
        "1) “Presidencialismo subnacional. Los poderes legislativos de los gobernadores en las constituciones provinciales” 2) “Sistemas electorales locales en la provincia de Córdoba: el dilema de la gobernabilidad frente a la representación” · Presencial",
        "1) “Presidencialismo subnacional. Los poderes legislativos de los gobernadores en las constituciones provinciales” 2) “Sistemas electorales locales en la provincia de Córdoba: el dilema de la gobernabilidad frente a la representación” · In person"
      ],
      [
        "2014 · Córdoba",
        "2014 · Córdoba",
        "Jornadas de Reflexión sobre el vigésimo aniversario de la reforma constitucional de 1994 (Universidad Siglo 21)",
        "Jornadas de Reflexión sobre el vigésimo aniversario de la reforma constitucional de 1994 (Universidad Siglo 21)",
        "“El Poder Ejecutivo y la reforma constitucional de 1994” · Presencial",
        "“El Poder Ejecutivo y la reforma constitucional de 1994” · In person"
      ],
      [
        "2014 · Córdoba",
        "2014 · Córdoba",
        "17° Seminario de Federalismo Fiscal (UNC / Academia Nacional de Derecho / IERAL)",
        "17° Seminario de Federalismo Fiscal (UNC / Academia Nacional de Derecho / IERAL)",
        "“Asignación de competencias y atribución de facultades tributarias en el régimen municipal argentino. Alcances y límites del poder tributario municipal” · Presencial",
        "“Asignación de competencias y atribución de facultades tributarias en el régimen municipal argentino. Alcances y límites del poder tributario municipal” · In person"
      ],
      [
        "2012 · Córdoba",
        "2012 · Córdoba",
        "VIII Encuentro de Jóvenes Docentes de Derecho Constitucional (AADC)",
        "VIII Encuentro de Jóvenes Docentes de Derecho Constitucional (AADC)",
        "“Algunas consideraciones sobre la Reforma Política en la Argentina” · Presencial",
        "“Algunas consideraciones sobre la Reforma Política en la Argentina” · In person"
      ],
      [
        "2012 · Paraná",
        "2012 · Paraná",
        "VI Jornadas de Investigación en Trabajo Social y III Jornadas de Investigación en Ciencia Política (UNER)",
        "VI Jornadas de Investigación en Trabajo Social y III Jornadas de Investigación en Ciencia Política (UNER)",
        "“Coparticipación y federalismo redistributivo” · Presencial",
        "“Coparticipación y federalismo redistributivo” · In person"
      ],
      [
        "2012 · Córdoba",
        "2012 · Córdoba",
        "Seminario “Investigación a la Carta” (Universidad Católica de Córdoba)",
        "Seminario “Investigación a la Carta” (Universidad Católica de Córdoba)",
        "“Conflicto y coordinación en las relaciones intergubernamentales en Argentina. Un análisis neoinstitucional a través del régimen de coparticipación federal de impuestos” · Presencial",
        "“Conflicto y coordinación en las relaciones intergubernamentales en Argentina. Un análisis neoinstitucional a través del régimen de coparticipación federal de impuestos” · In person"
      ],
      [
        "2012 · Rosario",
        "2012 · Rosario",
        "IX Congreso Nacional de Derecho Político: “Recuperando la Política y el Derecho” (AADP)",
        "IX Congreso Nacional de Derecho Político: “Recuperando la Política y el Derecho” (AADP)",
        "“La región interprovincial interrogada. El caso de la Región Centro de la República Argentina” · Presencial",
        "“La región interprovincial interrogada. El caso de la Región Centro de la República Argentina” · In person"
      ],
      [
        "2012 · Santa Fe",
        "2012 · Santa Fe",
        "1eras Jornadas de Ciencia Política del Litoral (UNL)",
        "1eras Jornadas de Ciencia Política del Litoral (UNL)",
        "“Federalismo Fiscal: Determinantes Políticos en las Transferencias de Recursos Fiscales” · Presencial",
        "“Federalismo Fiscal: Determinantes Políticos en las Transferencias de Recursos Fiscales” · In person"
      ],
      [
        "2011 · Córdoba",
        "2011 · Córdoba",
        "XXII Simposio de Historia del Derecho Argentino (Academia Nacional de Derecho y Cs. Sociales de Córdoba)",
        "XXII Simposio de Historia del Derecho Argentino (Academia Nacional de Derecho y Cs. Sociales de Córdoba)",
        "“Las relaciones intergubernamentales en la República Argentina desde una perspectiva histórica” · Presencial",
        "“Las relaciones intergubernamentales en la República Argentina desde una perspectiva histórica” · In person"
      ],
      [
        "2011 · Córdoba",
        "2011 · Córdoba",
        "XII Jornada Sobre Experiencia en Investigación (CIJS - UNC)",
        "XII Jornada Sobre Experiencia en Investigación (CIJS - UNC)",
        "“Procesos de negociación y recursos de acción en las relaciones intergubernamentales en Argentina (Avances en la investigación de tesis doctoral...)” · Presencial",
        "“Procesos de negociación y recursos de acción en las relaciones intergubernamentales en Argentina (Avances en la investigación de tesis doctoral...)” · In person"
      ],
      [
        "2011 · Córdoba",
        "2011 · Córdoba",
        "X Congreso Nacional de Ciencia Política: “Democracia, Integración y Crisis en el Nuevo Orden Global: Tensiones y desafíos para el análisis político” (SAAP)",
        "X Congreso Nacional de Ciencia Política: “Democracia, Integración y Crisis en el Nuevo Orden Global: Tensiones y desafíos para el análisis político” (SAAP)",
        "“Coordinación y conflicto en las relaciones intergubernamentales. Los pactos fiscales de la década del ‘90” · Presencial",
        "“Coordinación y conflicto en las relaciones intergubernamentales. Los pactos fiscales de la década del ‘90” · In person"
      ],
      [
        "2011 · Resistencia",
        "2011 · Resistencia",
        "Sexto Congreso Argentino de Administración Pública: “Gobernabilidad Democrática, Desarrollo Económico e Inclusión Social”",
        "Sexto Congreso Argentino de Administración Pública: “Gobernabilidad Democrática, Desarrollo Económico e Inclusión Social”",
        "“Aproximaciones metodológicas para el estudio de las relaciones fiscales intergubernamentales” · Presencial",
        "“Aproximaciones metodológicas para el estudio de las relaciones fiscales intergubernamentales” · In person"
      ],
      [
        "2011 · Córdoba",
        "2011 · Córdoba",
        "VIII Congreso Nacional de Derecho Político: “El Derecho Frente a los Desafíos de la Institucionalidad Democrática” (AADP)",
        "VIII Congreso Nacional de Derecho Político: “El Derecho Frente a los Desafíos de la Institucionalidad Democrática” (AADP)",
        "“Procesos de Negociación en las Relaciones Intergubernamentales. Un repaso de los distintos Pactos y Acuerdos en materia Fiscal” · Presencial",
        "“Procesos de Negociación en las Relaciones Intergubernamentales. Un repaso de los distintos Pactos y Acuerdos en materia Fiscal” · In person"
      ],
      [
        "2011 · Córdoba",
        "2011 · Córdoba",
        "Primer Encuentro de Jóvenes Investigadores del CIJS (UNC)",
        "Primer Encuentro de Jóvenes Investigadores del CIJS (UNC)",
        "“Relaciones Intergubernamentales en Argentina. Un análisis neoinstitucional a través del Régimen de Coparticipación Federal de Impuestos” · Presencial",
        "“Relaciones Intergubernamentales en Argentina. Un análisis neoinstitucional a través del Régimen de Coparticipación Federal de Impuestos” · In person"
      ],
      [
        "2010 · Córdoba",
        "2010 · Córdoba",
        "II Jornadas Internacionales de Problemas Latinoamericanos: “Movimientos Sociales, Procesos Políticos y Conflicto Social: Escenarios de disputa”",
        "II Jornadas Internacionales de Problemas Latinoamericanos: “Movimientos Sociales, Procesos Políticos y Conflicto Social: Escenarios de disputa”",
        "“Federalismo y Sistema de Partidos en Argentina” · Presencial",
        "“Federalismo y Sistema de Partidos en Argentina” · In person"
      ],
      [
        "2010 · Corrientes",
        "2010 · Corrientes",
        "VII Congreso Nacional de Derecho Político: “La Política y el Derecho en el Bicentenario” (AADP)",
        "VII Congreso Nacional de Derecho Político: “La Política y el Derecho en el Bicentenario” (AADP)",
        "“El Neoinstitucionalismo y su aporte a las ciencias políticas y jurídicas” · Presencial",
        "“El Neoinstitucionalismo y su aporte a las ciencias políticas y jurídicas” · In person"
      ],
      [
        "2010 · Paraná",
        "2010 · Paraná",
        "II Jornadas de Investigación en Ciencia Política (UNER)",
        "II Jornadas de Investigación en Ciencia Política (UNER)",
        "“Desafíos Teóricos y Metodológicos de la Investigación en las Ciencias políticas y Jurídicas. Notas de avance de tesis doctoral «Relaciones Intergubernamentales Nación-Provincias»” · Presencial",
        "“Desafíos Teóricos y Metodológicos de la Investigación en las Ciencias políticas y Jurídicas. Notas de avance de tesis doctoral «Relaciones Intergubernamentales Nación-Provincias»” · In person"
      ],
      [
        "2010 · Córdoba",
        "2010 · Córdoba",
        "Jornadas de Derecho Político (Facultad de Derecho y Cs. Sociales - UNC)",
        "Jornadas de Derecho Político (Facultad de Derecho y Cs. Sociales - UNC)",
        "“El Neoinstitucionalismo y su aporte a las ciencias políticas y jurídicas” · Presencial",
        "“El Neoinstitucionalismo y su aporte a las ciencias políticas y jurídicas” · In person"
      ],
      [
        "2010 · Córdoba",
        "2010 · Córdoba",
        "XI Jornada Sobre Experiencia en Investigación (CIJS - UNC)",
        "XI Jornada Sobre Experiencia en Investigación (CIJS - UNC)",
        "“Experiencias sobre investigación en la tesis doctoral: «Conflicto y Coordinación política en las Relaciones Intergubernamentales en Argentina. Un análisis neoinstitucional a través del Régimen de Coparticipación Federal de Impuestos»” · Presencial",
        "“Experiencias sobre investigación en la tesis doctoral: «Conflicto y Coordinación política en las Relaciones Intergubernamentales en Argentina. Un análisis neoinstitucional a través del Régimen de Coparticipación Federal de Impuestos»” · In person"
      ],
      [
        "2010 · San Juan",
        "2010 · San Juan",
        "1er Congreso Internacional Extraordinario de Ciencia Política: “América Latina: Los Desafíos Políticos de la diversidad. Hacia la construcción del futuro”",
        "1er Congreso Internacional Extraordinario de Ciencia Política: “América Latina: Los Desafíos Políticos de la diversidad. Hacia la construcción del futuro”",
        "“Conflictos interprovinciales en el federalismo argentino desde un análisis neoinstitucional. El caso de La Pampa y Mendoza por el aprovechamiento de ríos interprovinciales” · Presencial",
        "“Conflictos interprovinciales en el federalismo argentino desde un análisis neoinstitucional. El caso de La Pampa y Mendoza por el aprovechamiento de ríos interprovinciales” · In person"
      ],
      [
        "2010 · Buenos Aires",
        "2010 · Buenos Aires",
        "V Congreso Latinoamericano de Ciencia Política: “Integración, diversidad y democracia en tiempos del Bicentenario” (ALACIP)",
        "V Congreso Latinoamericano de Ciencia Política: “Integración, diversidad y democracia en tiempos del Bicentenario” (ALACIP)",
        "“Nuevo Debate sobre la Ley de Coparticipación. Un análisis desde la teoría de juegos” · Presencial",
        "“Nuevo Debate sobre la Ley de Coparticipación. Un análisis desde la teoría de juegos” · In person"
      ],
      [
        "2010 · Buenos Aires",
        "2010 · Buenos Aires",
        "VI Jornadas Internacionales de Estado y Sociedad: “Estado y Crisis: ¿nuevos roles o viejas responsabilidades?”",
        "VI Jornadas Internacionales de Estado y Sociedad: “Estado y Crisis: ¿nuevos roles o viejas responsabilidades?”",
        "“Las Relaciones Intergubernamentales en Argentina: Conflictividad y Cooperación” · Presencial",
        "“Las Relaciones Intergubernamentales en Argentina: Conflictividad y Cooperación” · In person"
      ],
      [
        "2009 · Córdoba",
        "2009 · Córdoba",
        "X Jornada Sobre Experiencia en Investigación (CIJS - UNC)",
        "X Jornada Sobre Experiencia en Investigación (CIJS - UNC)",
        "“Aspectos metodológicos para el desarrollo de la tesis doctoral ‘Conflicto y Coordinación política en las Relaciones Intergubernamentales en Argentina. Un análisis neoinstitucional a través del Régimen de Coparticipación Federal de Impuestos’” · Presencial",
        "“Aspectos metodológicos para el desarrollo de la tesis doctoral ‘Conflicto y Coordinación política en las Relaciones Intergubernamentales en Argentina. Un análisis neoinstitucional a través del Régimen de Coparticipación Federal de Impuestos’” · In person"
      ],
      [
        "2009 · Catamarca",
        "2009 · Catamarca",
        "VI Congreso Nacional de Derecho Político: “Crisis Global e Instituciones Políticas” (AADP)",
        "VI Congreso Nacional de Derecho Político: “Crisis Global e Instituciones Políticas” (AADP)",
        "“Partidos Políticos como vías de articulación de las relaciones intergubernamentales” · Presencial",
        "“Partidos Políticos como vías de articulación de las relaciones intergubernamentales” · In person"
      ],
      [
        "2009 · Santa Fe",
        "2009 · Santa Fe",
        "9° Congreso Nacional de Ciencia Política: “Centros y periferias: equilibrios y asimetrías en las relaciones de poder” (SAAP)",
        "9° Congreso Nacional de Ciencia Política: “Centros y periferias: equilibrios y asimetrías en las relaciones de poder” (SAAP)",
        "“Deficiencias en la estructura institucional de las Relaciones Intergubernamentales en Argentina” · Presencial",
        "“Deficiencias en la estructura institucional de las Relaciones Intergubernamentales en Argentina” · In person"
      ],
      [
        "2009 · San Juan",
        "2009 · San Juan",
        "5to Congreso Argentino de Administración Pública: “Administración Pública y Cuestión Federal: la red Nación, Provincias y Municipios”",
        "5to Congreso Argentino de Administración Pública: “Administración Pública y Cuestión Federal: la red Nación, Provincias y Municipios”",
        "“La Jurisdicción Dirimente de la Corte Suprema en los conflictos interjurisdiccionales” · Presencial",
        "“La Jurisdicción Dirimente de la Corte Suprema en los conflictos interjurisdiccionales” · In person"
      ],
      [
        "2009 · Villa María",
        "2009 · Villa María",
        "II Jornadas de Ciencia Política: “Los Nuevos Procesos de Democratización en Argentina y América Latina”",
        "II Jornadas de Ciencia Política: “Los Nuevos Procesos de Democratización en Argentina y América Latina”",
        "“Fragmentación Partidaria y Gobiernos Divididos” · Presencial",
        "“Fragmentación Partidaria y Gobiernos Divididos” · In person"
      ],
      [
        "2008 · Córdoba",
        "2008 · Córdoba",
        "II Congreso Nacional de la Red KAS: “Sin federalismo real no hay desarrollo posible”",
        "II Congreso Nacional de la Red KAS: “Sin federalismo real no hay desarrollo posible”",
        "“Deficiencias institucionales del sistema Federal Argentino, con especial relación al Régimen de Coparticipación Federal de Impuestos” · Presencial",
        "“Deficiencias institucionales del sistema Federal Argentino, con especial relación al Régimen de Coparticipación Federal de Impuestos” · In person"
      ]
    ]
  },
  {
    "id": "espana",
    "ciudad": [
      "España",
      "Spain"
    ],
    "pais": [
      "Madrid · Granada · Palma de Mallorca · Alicante",
      "Madrid · Granada · Palma de Mallorca · Alicante"
    ],
    "bandera": "es",
    "lat": 40.42,
    "lon": -3.7,
    "tipo": [
      "8 congresos",
      "8 conferences"
    ],
    "items": [
      [
        "2026 · Madrid",
        "2026 · Madrid",
        "Seminario Internacional “Cuestiones actuales de Derecho Constitucional: una visión comparada” (Universidad Europea de Madrid)",
        "Seminario Internacional “Cuestiones actuales de Derecho Constitucional: una visión comparada” (Universidad Europea de Madrid)",
        "“Federalismo fiscal y desigualdad social” · Presencial",
        "“Federalismo fiscal y desigualdad social” · In person"
      ],
      [
        "2025 · Granada",
        "2025 · Granada",
        "Seminario en la Facultad de Derecho de la Universidad de Granada (Cátedra Jean Monnet)",
        "Seminario en la Facultad de Derecho de la Universidad de Granada (Cátedra Jean Monnet)",
        "“La «Constitución inconclusa»: El federalismo fiscal en el 30º aniversario de la reforma del '94. Inmovilismo institucional y desigualdades interregionales en el federalismo argentino” · Presencial",
        "“La «Constitución inconclusa»: El federalismo fiscal en el 30º aniversario de la reforma del '94. Inmovilismo institucional y desigualdades interregionales en el federalismo argentino” · In person"
      ],
      [
        "2025 · Palma de Mallorca",
        "2025 · Palma de Mallorca",
        "Seminario de Investigación: “Equidad y derecho en la era digital” (Universitat de les Illes Balears)",
        "Seminario de Investigación: “Equidad y derecho en la era digital” (Universitat de les Illes Balears)",
        "“Avances en la reglamentación de IA en las constituciones provinciales” · Presencial",
        "“Avances en la reglamentación de IA en las constituciones provinciales” · In person"
      ],
      [
        "2024 · Madrid",
        "2024 · Madrid",
        "10th ICON•S Annual Conference: “The Future of Public Law: Resilience, Sustainability and Artificial Intelligence” (IE Law School)",
        "10th ICON•S Annual Conference: “The Future of Public Law: Resilience, Sustainability and Artificial Intelligence” (IE Law School)",
        "“The Role of Constitutional Courts in Intergovernmental Conflict Resolution. The Argentine Case” · Presencial",
        "“The Role of Constitutional Courts in Intergovernmental Conflict Resolution. The Argentine Case” · In person"
      ],
      [
        "2022 · Granada",
        "2022 · Granada",
        "Seminario Internacional “Buen Gobierno, Descentralización y autonomía municipal en Argentina y España...” (Universidad de Granada)",
        "Seminario Internacional “Buen Gobierno, Descentralización y autonomía municipal en Argentina y España...” (Universidad de Granada)",
        "“La autonomía municipal en la jurisprudencia de la Corte Suprema de Justicia de la Nación” · Presencial",
        "“La autonomía municipal en la jurisprudencia de la Corte Suprema de Justicia de la Nación” · In person"
      ],
      [
        "2022 · Madrid",
        "2022 · Madrid",
        "Curso Interinstitucional “Mujer, Derechos Humanos y Nuevas Vulnerabilidades” (URJC / Siglo 21 / UGR)",
        "Curso Interinstitucional “Mujer, Derechos Humanos y Nuevas Vulnerabilidades” (URJC / Siglo 21 / UGR)",
        "“Derechos Humanos y el concepto de vulnerabilidad en la jurisprudencia de la Corte Suprema de Justicia Argentina” · Presencial",
        "“Derechos Humanos y el concepto de vulnerabilidad en la jurisprudencia de la Corte Suprema de Justicia Argentina” · In person"
      ],
      [
        "2017 · Alicante",
        "2017 · Alicante",
        "Dialegs D’Estiu. Fòrum Ètica Pública i Democràcia (Universidad de Alicante)",
        "Dialegs D’Estiu. Fòrum Ètica Pública i Democràcia (Universidad de Alicante)",
        "“El Derecho al Acceso a la Información Pública en Argentina. La nueva Ley de Acceso a la Información” · Presencial",
        "“El Derecho al Acceso a la Información Pública en Argentina. La nueva Ley de Acceso a la Información” · In person"
      ],
      [
        "2017 · Granada",
        "2017 · Granada",
        "Workshop Internacional: “Servicios Públicos y ciudadanía en gobiernos multinivel; análisis comparado de su financiación” (Universidad de Granada)",
        "Workshop Internacional: “Servicios Públicos y ciudadanía en gobiernos multinivel; análisis comparado de su financiación” (Universidad de Granada)",
        "“Financiación de servicios públicos y relaciones intergubernamentales: valoración de la descentralización fiscal” · Presencial",
        "“Financiación de servicios públicos y relaciones intergubernamentales: valoración de la descentralización fiscal” · In person"
      ]
    ]
  },
  {
    "id": "italia",
    "ciudad": [
      "Italia",
      "Italy"
    ],
    "pais": [
      "Pisa · Bolzano · Forlì · Bolonia · Reggio Calabria",
      "Pisa · Bolzano · Forlì · Bologna · Reggio Calabria"
    ],
    "bandera": "it",
    "lat": 44.49,
    "lon": 11.34,
    "tipo": [
      "7 congresos",
      "7 conferences"
    ],
    "items": [
      [
        "2024 · Pisa",
        "2024 · Pisa",
        "Seminario en el marco del módulo Jean Monnet ENACTING (Scuola Superiore Sant'Anna)",
        "Seminario en el marco del módulo Jean Monnet ENACTING (Scuola Superiore Sant'Anna)",
        "“Federalism and Subnational Democracy in Argentina” · Presencial",
        "“Federalism and Subnational Democracy in Argentina” · In person"
      ],
      [
        "2024 · Bolzano",
        "2024 · Bolzano",
        "Seminario “Latin America and the Separation of Power at Subnational Level” (EURAC Research)",
        "Seminario “Latin America and the Separation of Power at Subnational Level” (EURAC Research)",
        "Presencial",
        "In person"
      ],
      [
        "2024 · Forlì",
        "2024 · Forlì",
        "Conferencia en Campus Forlì, Istituto di Studi Avanzati, Università di Bologna",
        "Conferencia en Campus Forlì, Istituto di Studi Avanzati, Università di Bologna",
        "“El sistema de gobierno federal y el presidencialismo argentino” · Presencial",
        "“El sistema de gobierno federal y el presidencialismo argentino” · In person"
      ],
      [
        "2024 · Bolonia",
        "2024 · Bologna",
        "Conferencia en el Istituto di Studi Avanzati, Università di Bologna",
        "Conferencia en el Istituto di Studi Avanzati, Università di Bologna",
        "“Unidad y diversidad. Un análisis de la desigualdad regional en los países federales europeos y americanos a través del sistema de igualación desde una perspectiva constitucional y fiscal” · Presencial",
        "“Unidad y diversidad. Un análisis de la desigualdad regional en los países federales europeos y americanos a través del sistema de igualación desde una perspectiva constitucional y fiscal” · In person"
      ],
      [
        "2024 · Bolonia",
        "2024 · Bologna",
        "Conferencia “Vetrina della Ricerca” (Istituto di Studi Avanzati - Università di Bologna)",
        "Conferencia “Vetrina della Ricerca” (Istituto di Studi Avanzati - Università di Bologna)",
        "Presentación sobre investigación en materia de federalismo fiscal · Virtual",
        "Presentación sobre investigación en materia de federalismo fiscal · Online"
      ],
      [
        "2024 · Reggio Calabria",
        "2024 · Reggio Calabria",
        "Seminar “Sport and Human Rights” (Università Mediterranea di Reggio Calabria)",
        "Seminar “Sport and Human Rights” (Università Mediterranea di Reggio Calabria)",
        "“Diritto allo Sport nel Costituzionalismo Latinoamericano e Argentino” · Virtual",
        "“Diritto allo Sport nel Costituzionalismo Latinoamericano e Argentino” · Online"
      ],
      [
        "2016 · Pisa",
        "2016 · Pisa",
        "44th Workshop of the Joint Sessions of the European Consortium for Political Research (ECPR)",
        "44th Workshop of the Joint Sessions of the European Consortium for Political Research (ECPR)",
        "“New Political Parties and the Challenge of Institutionalization in Argentine Party System. An Analysis of Propuesta Republicana Party” · Presencial",
        "“New Political Parties and the Challenge of Institutionalization in Argentine Party System. An Analysis of Propuesta Republicana Party” · In person"
      ]
    ]
  },
  {
    "id": "brasil",
    "ciudad": [
      "Brasil",
      "Brazil"
    ],
    "pais": [
      "Brasilia · Três Lagoas · Belo Horizonte",
      "Brasilia · Três Lagoas · Belo Horizonte"
    ],
    "bandera": "br",
    "lat": -19.92,
    "lon": -43.94,
    "tipo": [
      "6 congresos",
      "6 conferences"
    ],
    "items": [
      [
        "2025 · Brasilia",
        "2025 · Brasilia",
        "11th ICON•S Annual Conference: “At the Crossroads of Public Law: Equality, Climate Emergency, and Democracy in the Digital Era” (UnB)",
        "11th ICON•S Annual Conference: “At the Crossroads of Public Law: Equality, Climate Emergency, and Democracy in the Digital Era” (UnB)",
        "“Autonomy and Sovereignty in Federal Countries” · Presencial",
        "“Autonomy and Sovereignty in Federal Countries” · In person"
      ],
      [
        "2025 · Brasilia",
        "2025 · Brasilia",
        "VII Congresso Internacional de Políticas Públicas e Desenvolvimento Social (Uniprocessus)",
        "VII Congresso Internacional de Políticas Públicas e Desenvolvimento Social (Uniprocessus)",
        "“Federalismo Fiscal e Desigualdade Social na Argentina e no Brasil” · Presencial",
        "“Federalismo Fiscal e Desigualdade Social na Argentina e no Brasil” · In person"
      ],
      [
        "2022 · Três Lagoas",
        "2022 · Três Lagoas",
        "IV SubConst - Seminário do Núcleo de Pesquisas em Subconstitucionalismo (UFMS)",
        "IV SubConst - Seminário do Núcleo de Pesquisas em Subconstitucionalismo (UFMS)",
        "“Federalismo e Derecho Constitucional Subnacional en Argentina” · Presencial",
        "“Federalismo e Derecho Constitucional Subnacional en Argentina” · In person"
      ],
      [
        "2015 · Belo Horizonte",
        "2015 · Belo Horizonte",
        "Conferencia en el marco de la disciplina Federalismo, Descentralização e Políticas Públicas (UFMG)",
        "Conferencia en el marco de la disciplina Federalismo, Descentralização e Políticas Públicas (UFMG)",
        "“Aspectos Fiscales del Federalismo Argentino” · Presencial",
        "“Aspectos Fiscales del Federalismo Argentino” · In person"
      ],
      [
        "2015 · Belo Horizonte",
        "2015 · Belo Horizonte",
        "Tercer Encuentro Semestral del Grupo de Estudio Federalismo e Políticas Sociais na Argentina e Brasil (UFMG)",
        "Tercer Encuentro Semestral del Grupo de Estudio Federalismo e Políticas Sociais na Argentina e Brasil (UFMG)",
        "“Federalismo Fiscal em Argentina” · Presencial",
        "“Federalismo Fiscal em Argentina” · In person"
      ],
      [
        "2015 · Belo Horizonte",
        "2015 · Belo Horizonte",
        "V Seminário Discente do Programa de Pós- Graduação em Ciência Política (UFMG)",
        "V Seminário Discente do Programa de Pós- Graduação em Ciência Política (UFMG)",
        "“La descentralización de políticas sociales en las federaciones latinoamericanas. Un análisis sobre las políticas de salud y educación en Argentina y Brasil” · Presencial",
        "“La descentralización de políticas sociales en las federaciones latinoamericanas. Un análisis sobre las políticas de salud y educación en Argentina y Brasil” · In person"
      ]
    ]
  },
  {
    "id": "colombia",
    "ciudad": [
      "Colombia",
      "Colombia"
    ],
    "pais": [
      "Tunja · Bogotá · Valledupar · Pereira",
      "Tunja · Bogotá · Valledupar · Pereira"
    ],
    "bandera": "co",
    "lat": 4.71,
    "lon": -74.07,
    "tipo": [
      "5 congresos",
      "5 conferences"
    ],
    "items": [
      [
        "2020 · Tunja",
        "2020 · Tunja",
        "I Coloquio de Derecho Constitucional (Fundación Universitaria Juan de Castellanos)",
        "I Coloquio de Derecho Constitucional (Fundación Universitaria Juan de Castellanos)",
        "“Emergencia pública, presidencialismo y Estado de Derecho en Argentina en el contexto del COVID- 19” · Virtual",
        "“Emergencia pública, presidencialismo y Estado de Derecho en Argentina en el contexto del COVID- 19” · Online"
      ],
      [
        "2018 · Tunja",
        "2018 · Tunja",
        "Conferencia en la Facultad de Ciencias Jurídicas de la Universidad de Boyacá",
        "Conferencia en la Facultad de Ciencias Jurídicas de la Universidad de Boyacá",
        "“El Control de constitucionalidad y los límites al poder de reforma constitucional en América Latina. Un análisis del caso argentino” · Presencial",
        "“El Control de constitucionalidad y los límites al poder de reforma constitucional en América Latina. Un análisis del caso argentino” · In person"
      ],
      [
        "2018 · Bogotá",
        "2018 · Bogotá",
        "Ciclo de Consejo de Estado En Línea (Consejo de Estado de la República de Colombia)",
        "Ciclo de Consejo de Estado En Línea (Consejo de Estado de la República de Colombia)",
        "“Control de constitucionalidad y límites al poder de reforma constitucional en América Latina. Un análisis comparativo de los modelos argentino y colombiano” · Presencial",
        "“Control de constitucionalidad y límites al poder de reforma constitucional en América Latina. Un análisis comparativo de los modelos argentino y colombiano” · In person"
      ],
      [
        "2018 · Valledupar",
        "2018 · Valledupar",
        "Segundo Encuentro de Investigaciones Socio- Jurídica, Derechos Humanos y Derecho Minero Ambiental (Fundación Universitaria del Área Andina)",
        "Segundo Encuentro de Investigaciones Socio- Jurídica, Derechos Humanos y Derecho Minero Ambiental (Fundación Universitaria del Área Andina)",
        "“El control de constitucionalidad en Argentina” · Presencial",
        "“El control de constitucionalidad en Argentina” · In person"
      ],
      [
        "2018 · Pereira",
        "2018 · Pereira",
        "Ciclo de Conferencias en Derecho Humanos (Fundación Universitaria del Área Andina)",
        "Ciclo de Conferencias en Derecho Humanos (Fundación Universitaria del Área Andina)",
        "“Acceso a la información Pública en Argentina. Aspectos legales y jurisprudenciales” · Presencial",
        "“Acceso a la información Pública en Argentina. Aspectos legales y jurisprudenciales” · In person"
      ]
    ]
  },
  {
    "id": "mexico",
    "ciudad": [
      "México",
      "Mexico"
    ],
    "pais": [
      "Pachuca · Ciudad de México · Colima",
      "Pachuca · Mexico City · Colima"
    ],
    "bandera": "mx",
    "lat": 19.43,
    "lon": -99.13,
    "tipo": [
      "4 congresos",
      "4 conferences"
    ],
    "items": [
      [
        "2026 · Pachuca",
        "2026 · Pachuca",
        "XV Congreso Internacional de Investigación Social 2026 (Universidad Autónoma del Estado de Hidalgo - ICSHu)",
        "XV Congreso Internacional de Investigación Social 2026 (Universidad Autónoma del Estado de Hidalgo - ICSHu)",
        "“El poder de Agenda de los Gobernadores en las Legislaturas Provinciales de Argentina” · Híbrida",
        "“El poder de Agenda de los Gobernadores en las Legislaturas Provinciales de Argentina” · Hybrid"
      ],
      [
        "2024",
        "2024",
        "Coloquio “La elección de juezas y jueces en el Estado Constitucional” (RIIDDS)",
        "Coloquio “La elección de juezas y jueces en el Estado Constitucional” (RIIDDS)",
        "Virtual",
        "Online"
      ],
      [
        "2022 · Ciudad de México",
        "2022 · Mexico City",
        "Workshop III Jean Monnet Network Meeting – BRIDGE (UNAM)",
        "Workshop III Jean Monnet Network Meeting – BRIDGE (UNAM)",
        "“La reelección presidencial indefinida en perspectiva constitucional e internacional comparada: reflexiones desde una mirada del derecho interamericano de los derechos humanos” · Presencial",
        "“La reelección presidencial indefinida en perspectiva constitucional e internacional comparada: reflexiones desde una mirada del derecho interamericano de los derechos humanos” · In person"
      ],
      [
        "2021 · Colima",
        "2021 · Colima",
        "V Congreso Internacional de Derecho: “Postpandemia y sostenibilidad” (Universidad de Colima)",
        "V Congreso Internacional de Derecho: “Postpandemia y sostenibilidad” (Universidad de Colima)",
        "“Democracia y Gobernanza en América Latina durante la pandemia. Tendencias autoritarias y reforzamiento del hiperpresidencialismo” · Virtual",
        "“Democracia y Gobernanza en América Latina durante la pandemia. Tendencias autoritarias y reforzamiento del hiperpresidencialismo” · Online"
      ]
    ]
  },
  {
    "id": "chile",
    "ciudad": [
      "Chile",
      "Chile"
    ],
    "pais": [
      "Santiago",
      "Santiago"
    ],
    "bandera": "cl",
    "lat": -33.45,
    "lon": -70.67,
    "tipo": [
      "2 congresos",
      "2 conferences"
    ],
    "items": [
      [
        "2022 · Santiago",
        "2022 · Santiago",
        "XI Congreso Latinoamericano de Ciencia Política (ALACIP)",
        "XI Congreso Latinoamericano de Ciencia Política (ALACIP)",
        "“La reelección en el sistema electoral de Córdoba, Argentina” · Presencial",
        "“La reelección en el sistema electoral de Córdoba, Argentina” · In person"
      ],
      [
        "2017 · Santiago",
        "2017 · Santiago",
        "VIII Congreso Internacional de Derecho (Universidad Alberto Hurtado)",
        "VIII Congreso Internacional de Derecho (Universidad Alberto Hurtado)",
        "“Nuevos Partidos políticos y grado de institucionalización en Argentina” · Presencial",
        "“Nuevos Partidos políticos y grado de institucionalización en Argentina” · In person"
      ]
    ]
  },
  {
    "id": "eeuu",
    "ciudad": [
      "Estados Unidos",
      "United States"
    ],
    "pais": [
      "Cambridge · New Orleans",
      "Cambridge · New Orleans"
    ],
    "bandera": "us",
    "lat": 38.9,
    "lon": -77.0,
    "tipo": [
      "2 congresos",
      "2 conferences"
    ],
    "items": [
      [
        "2019 · Cambridge",
        "2019 · Cambridge",
        "Conferencia en Harvard Law School (Harvard SDJ Association)",
        "Conferencia en Harvard Law School (Harvard SDJ Association)",
        "“Decentralization, Intergovernmental Relations and Regional Inequality in Argentina” · Presencial",
        "“Decentralization, Intergovernmental Relations and Regional Inequality in Argentina” · In person"
      ],
      [
        "2017 · New Orleans",
        "2017 · New Orleans",
        "2017 Annual Meeting of the Southern Political Science Association",
        "2017 Annual Meeting of the Southern Political Science Association",
        "“Measuring the Degree of Institutionalization of New Political Parties in Argentina. An Analysis of Propuesta Republicana Party” · Presencial",
        "“Measuring the Degree of Institutionalization of New Political Parties in Argentina. An Analysis of Propuesta Republicana Party” · In person"
      ]
    ]
  },
  {
    "id": "rusia",
    "ciudad": [
      "Rusia",
      "Russia"
    ],
    "pais": [
      "Moscú y San Petersburgo",
      "Moscow and Saint Petersburg"
    ],
    "bandera": "ru",
    "lat": 55.75,
    "lon": 37.62,
    "tipo": [
      "2 congresos",
      "2 conferences"
    ],
    "items": [
      [
        "2026 · Moscú y San Petersburgo",
        "2026 · Moscow and Saint Petersburg",
        "IX International Scientific Conference: “Federalism in Contemporary Public Law”",
        "IX International Scientific Conference: “Federalism in Contemporary Public Law”",
        "“Autonomous City of Buenos Aires as a special subject within the Argentine federal system” · Virtual",
        "“Autonomous City of Buenos Aires as a special subject within the Argentine federal system” · Online"
      ],
      [
        "2023 · Moscú y San Petersburgo",
        "2023 · Moscow and Saint Petersburg",
        "VI International Scientific Conference “Federalism in Contemporary Public Law”",
        "VI International Scientific Conference “Federalism in Contemporary Public Law”",
        "“The Role of Constitutional Courts in Intergobernamental Conflict Resolution. The Argentine Case” · Virtual",
        "“The Role of Constitutional Courts in Intergobernamental Conflict Resolution. The Argentine Case” · Online"
      ]
    ]
  },
  {
    "id": "alemania",
    "ciudad": [
      "Alemania",
      "Germany"
    ],
    "pais": [
      "Mainz",
      "Mainz"
    ],
    "bandera": "de",
    "lat": 50.0,
    "lon": 8.27,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2013 · Mainz",
        "2013 · Mainz",
        "41st Workshop of the Joint Sessions of the European Consortium for Political Research (ECPR)",
        "41st Workshop of the Joint Sessions of the European Consortium for Political Research (ECPR)",
        "“The Dinamics of the Party System in a Federal State. A general Proposal and the Case of Argentina” · Presencial",
        "“The Dinamics of the Party System in a Federal State. A general Proposal and the Case of Argentina” · In person"
      ]
    ]
  },
  {
    "id": "austria",
    "ciudad": [
      "Austria",
      "Austria"
    ],
    "pais": [
      "Viena",
      "Vienna"
    ],
    "bandera": "at",
    "lat": 48.21,
    "lon": 16.37,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2013 · Viena",
        "2013 · Vienna",
        "International Conference for Academic Disciplines (IJAS)",
        "International Conference for Academic Disciplines (IJAS)",
        "“Negotiated Agreement in Intergovernmental Relations in Argentina. The Case of Federal Revenue Sharing” · Presencial",
        "“Negotiated Agreement in Intergovernmental Relations in Argentina. The Case of Federal Revenue Sharing” · In person"
      ]
    ]
  },
  {
    "id": "dinamarca",
    "ciudad": [
      "Dinamarca",
      "Denmark"
    ],
    "pais": [
      "Aarhus",
      "Aarhus"
    ],
    "bandera": "dk",
    "lat": 56.16,
    "lon": 10.2,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2016 · Aarhus",
        "2016 · Aarhus",
        "2016 Public Management Research Conference (PMRC)",
        "2016 Public Management Research Conference (PMRC)",
        "“Fiscal (De)Centralization and Multilevel Governments in Different Institutional Settings. Argentina and Denmark in comparative perspective (2000-2015)” · Presencial",
        "“Fiscal (De)Centralization and Multilevel Governments in Different Institutional Settings. Argentina and Denmark in comparative perspective (2000-2015)” · In person"
      ]
    ]
  },
  {
    "id": "estonia",
    "ciudad": [
      "Estonia",
      "Estonia"
    ],
    "pais": [
      "Tartu",
      "Tartu"
    ],
    "bandera": "ee",
    "lat": 58.38,
    "lon": 26.72,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2016 · Tartu",
        "2016 · Tartu",
        "6th Graduate Student Conference of the European Consortium for Political Research (ECPR)",
        "6th Graduate Student Conference of the European Consortium for Political Research (ECPR)",
        "“Are Federal Countries more Decentralized than Unitary Ones? A Comparative Analysis of Fiscal Decentralization in European and Latin- American Countries” · Presencial",
        "“Are Federal Countries more Decentralized than Unitary Ones? A Comparative Analysis of Fiscal Decentralization in European and Latin- American Countries” · In person"
      ]
    ]
  },
  {
    "id": "irlanda",
    "ciudad": [
      "Irlanda",
      "Ireland"
    ],
    "pais": [
      "Dublín",
      "Dublin"
    ],
    "bandera": "ie",
    "lat": 53.35,
    "lon": -6.26,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2026 · Dublín",
        "2026 · Dublin",
        "12th ICON•S Annual Conference: “Reimagining Public Law for a Fractured World: Technology, Identity & Truth” (University of Dublin)",
        "12th ICON•S Annual Conference: “Reimagining Public Law for a Fractured World: Technology, Identity & Truth” (University of Dublin)",
        "1) “Digital Constitutionalism in the Argentine Provinces: Subnational Units as Laboratories for New Fundamental Rights” 2) “Subnational Democratic Quality and the Rule of Law: Evidence from an Expert Survey in Argentine Provinces” · Presencial",
        "1) “Digital Constitutionalism in the Argentine Provinces: Subnational Units as Laboratories for New Fundamental Rights” 2) “Subnational Democratic Quality and the Rule of Law: Evidence from an Expert Survey in Argentine Provinces” · In person"
      ]
    ]
  },
  {
    "id": "portugal",
    "ciudad": [
      "Portugal",
      "Portugal"
    ],
    "pais": [
      "Aveiro",
      "Aveiro"
    ],
    "bandera": "pt",
    "lat": 40.64,
    "lon": -8.65,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2020 · Aveiro",
        "2020 · Aveiro",
        "II Congreso Iberoamericano de Estudios Municipales (RedUni / UIM / Universidade de Aveiro)",
        "II Congreso Iberoamericano de Estudios Municipales (RedUni / UIM / Universidade de Aveiro)",
        "“(Des)coordinación multinivel. Un análisis de casos jurisprudenciales a partir de los principios de las relaciones intergubernamentales en Argentina durante la pandemia COVID-19” · Virtual",
        "“(Des)coordinación multinivel. Un análisis de casos jurisprudenciales a partir de los principios de las relaciones intergubernamentales en Argentina durante la pandemia COVID-19” · Online"
      ]
    ]
  },
  {
    "id": "suiza",
    "ciudad": [
      "Suiza",
      "Switzerland"
    ],
    "pais": [
      "Friburgo",
      "Fribourg"
    ],
    "bandera": "ch",
    "lat": 46.8,
    "lon": 7.15,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2023 · Friburgo",
        "2023 · Fribourg",
        "Seminario “Turn on Federalism. Discussing the shades of Federalism” (Fribourg University)",
        "Seminario “Turn on Federalism. Discussing the shades of Federalism” (Fribourg University)",
        "“Decentralization and Inequality in Argentina” · Presencial",
        "“Decentralization and Inequality in Argentina” · In person"
      ]
    ]
  },
  {
    "id": "uruguay",
    "ciudad": [
      "Uruguay",
      "Uruguay"
    ],
    "pais": [
      "Punta del Este",
      "Punta del Este"
    ],
    "bandera": "uy",
    "lat": -34.96,
    "lon": -54.95,
    "tipo": [
      "1 congreso",
      "1 conference"
    ],
    "items": [
      [
        "2019 · Punta del Este",
        "2019 · Punta del Este",
        "XIII Jornadas ASADIP 2019: “Eficacia transnacional del derecho”",
        "XIII Jornadas ASADIP 2019: “Eficacia transnacional del derecho”",
        "“El impacto de las nuevas tecnologías en la cooperación jurídica internacional” · Presencial",
        "“El impacto de las nuevas tecnologías en la cooperación jurídica internacional” · In person"
      ]
    ]
  }
];
