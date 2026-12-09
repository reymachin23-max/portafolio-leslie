/* =====================================================================
   PORTFOLIO DATA — projects, gallery, strengths & certificates
   ---------------------------------------------------------------------
   Every visible text is an object { en, de, es }.
   Case-study sections are arrays of bullet points per language.

   HOW TO EDIT
   • Add a photo to a project: copy the file to assets/img/ and add
     { type: "image", src: "assets/img/your-file.jpg" } to its media list.
   • Add a video: { type: "video", src: "assets/video/file.mp4" }
     or a YouTube link: { type: "youtube", id: "VIDEO_ID" }.
   • Add a certificate PDF/image: copy it to assets/certificates/ and set
     file: "assets/certificates/your-file.pdf" on the certificate entry.
   ===================================================================== */

(function () {
  // Helper: builds a numbered image list, e.g. imgs("schneider", 21)
  function imgs(prefix, count) {
    var list = [];
    for (var i = 1; i <= count; i++) {
      list.push({ type: "image", src: "assets/img/" + prefix + "-" + String(i).padStart(2, "0") + ".jpg" });
    }
    return list;
  }

  window.PORTFOLIO = {
    profilePhoto: "assets/img/profile.jpg",

    /* ---------- About-section photo gallery ---------- */
    gallery: [
      {
        src: "assets/img/gallery-01.jpg",
        caption: {
          en: "Smart Automation • Hochschule Harz",
          de: "Smart Automation • Hochschule Harz",
          es: "Smart Automation • Hochschule Harz"
        }
      },
      {
        src: "assets/img/gallery-02.jpg",
        caption: {
          en: "Industrial Robotics & Cobot Integration",
          de: "Industrierobotik & Cobot-Integration",
          es: "Robótica industrial e integración de cobots"
        }
      },
      {
        src: "assets/img/gallery-03.jpg",
        caption: {
          en: "3D CAD & Rapid Prototyping (SolidWorks)",
          de: "3D-CAD & Rapid Prototyping (SolidWorks)",
          es: "CAD 3D y prototipado rápido (SolidWorks)"
        }
      },
      {
        src: "assets/img/gallery-04.jpg",
        caption: {
          en: "Wernigerode, Saxony-Anhalt, Germany",
          de: "Wernigerode, Sachsen-Anhalt, Deutschland",
          es: "Wernigerode, Sajonia-Anhalt, Alemania"
        }
      },
      {
        src: "assets/img/gallery-05.jpg",
        caption: {
          en: "German language certifications up to B1 level.",
          de: "Deutsch-Sprachzertifikate bis Niveau B1.",
          es: "Certificaciones de idioma alemán hasta nivel B1."
        }
      }
    ],

    /* ---------- Strengths: Adaptation, Continuous Learning, Systems Thinking ---------- */
    strengths: [
      {
        icon: "adapt",
        title: { en: "Adaptation", de: "Anpassungsfähigkeit", es: "Adaptación" },
        text: {
          en: "I moved from Mexico to Germany to study Smart Automation in a new language, a new academic system and a new culture. I see change as an engineering problem: understand the new context quickly, adjust the method and keep delivering.",
          de: "Ich bin von Mexiko nach Deutschland gezogen, um Smart Automation in einer neuen Sprache, einem neuen Hochschulsystem und einer neuen Kultur zu studieren. Veränderung betrachte ich als Ingenieursaufgabe: den neuen Kontext schnell verstehen, die Methode anpassen und weiter liefern.",
          es: "Me mudé de México a Alemania para estudiar Smart Automation en un nuevo idioma, un nuevo sistema académico y una nueva cultura. Veo el cambio como un problema de ingeniería: entender rápido el nuevo contexto, ajustar el método y seguir entregando resultados."
        },
        evidence: {
          en: [
            "Dual-degree study stay at Hochschule Harz while continuing my Tec de Monterrey program.",
            "Projects with three different industry partners (Schneider Electric, Manchester Robotics, John Deere), each with its own requirements and standards.",
            "Comfortable switching between mechanics, electronics, PLC and software within the same project."
          ],
          de: [
            "Doppelabschluss-Studienaufenthalt an der Hochschule Harz parallel zum Studium am Tec de Monterrey.",
            "Projekte mit drei verschiedenen Industriepartnern (Schneider Electric, Manchester Robotics, John Deere) mit jeweils eigenen Anforderungen und Standards.",
            "Sicherer Wechsel zwischen Mechanik, Elektronik, SPS und Software innerhalb eines Projekts."
          ],
          es: [
            "Estancia de doble titulación en la Hochschule Harz mientras continúo mi programa en el Tec de Monterrey.",
            "Proyectos con tres socios industriales distintos (Schneider Electric, Manchester Robotics, John Deere), cada uno con sus propios requisitos y estándares.",
            "Me muevo con soltura entre mecánica, electrónica, PLC y software dentro de un mismo proyecto."
          ]
        },
        value: {
          en: "Short onboarding time and a calm, structured response to changing priorities on the shop floor or in the project plan.",
          de: "Kurze Einarbeitungszeit und eine ruhige, strukturierte Reaktion auf wechselnde Prioritäten in der Fertigung oder im Projektplan.",
          es: "Tiempo de incorporación corto y una respuesta tranquila y estructurada ante prioridades cambiantes en planta o en el plan del proyecto."
        }
      },
      {
        icon: "learn",
        title: { en: "Continuous Learning", de: "Kontinuierliches Lernen", es: "Aprendizaje Continuo" },
        text: {
          en: "I treat learning as part of the job, not as a phase that ends with the degree. I set myself measurable learning goals — certification tracks, language levels, new tools — and build on each one in the next project.",
          de: "Lernen ist für mich Teil der Arbeit und keine Phase, die mit dem Abschluss endet. Ich setze mir messbare Lernziele — Zertifizierungspfade, Sprachniveaus, neue Tools — und baue im nächsten Projekt darauf auf.",
          es: "Considero el aprendizaje parte del trabajo, no una etapa que termina con el título. Me pongo metas de aprendizaje medibles — rutas de certificación, niveles de idioma, nuevas herramientas — y construyo sobre cada una en el siguiente proyecto."
        },
        evidence: {
          en: [
            "Universal Robots Academy: e-Series Core (2025) → Professional (2026) → Application Track (2026).",
            "German from B1 (Goethe) to B2.1, actively working towards B2 while studying in Germany.",
            "New fields at Hochschule Harz: Industry 4.0, cleanroom technology, solar hydrogen and fuel-cell labs."
          ],
          de: [
            "Universal Robots Academy: e-Series Core (2025) → Professional (2026) → Application Track (2026).",
            "Deutsch von B1 (Goethe) auf B2.1, aktiv auf dem Weg zu B2 während des Studiums in Deutschland.",
            "Neue Fachgebiete an der Hochschule Harz: Industrie 4.0, Reinraumtechnik, solarer Wasserstoff und Brennstoffzellen-Labore."
          ],
          es: [
            "Universal Robots Academy: e-Series Core (2025) → Professional (2026) → Application Track (2026).",
            "Alemán de B1 (Goethe) a B2.1, avanzando activamente hacia B2 mientras estudio en Alemania.",
            "Nuevas áreas en la Hochschule Harz: Industria 4.0, salas limpias, hidrógeno solar y laboratorios de celdas de combustible."
          ]
        },
        value: {
          en: "An intern who closes knowledge gaps independently and brings current tools and methods back into the team.",
          de: "Eine Praktikantin, die Wissenslücken selbstständig schließt und aktuelle Tools und Methoden ins Team einbringt.",
          es: "Una practicante que cierra brechas de conocimiento por su cuenta y trae herramientas y métodos actuales al equipo."
        }
      },
      {
        icon: "system",
        title: { en: "Systems Thinking", de: "Systemdenken", es: "Visión de Sistema" },
        text: {
          en: "A robot cell is only as good as its weakest interface. I look at the complete chain — mechanics, sensors, PLC logic, network, safety, cost and the operator — before optimizing a single component.",
          de: "Eine Roboterzelle ist nur so gut wie ihre schwächste Schnittstelle. Ich betrachte die gesamte Kette — Mechanik, Sensorik, SPS-Logik, Netzwerk, Sicherheit, Kosten und den Bediener — bevor ich eine einzelne Komponente optimiere.",
          es: "Una celda robótica es tan buena como su interfaz más débil. Analizo la cadena completa — mecánica, sensores, lógica PLC, red, seguridad, costos y el operador — antes de optimizar un solo componente."
        },
        evidence: {
          en: [
            "Schneider Electric cell: cobot, PLC, vision camera, HMI, SCADA and PC supervision integrated over one Industrial Ethernet network.",
            "Virtual commissioning in Siemens Process Simulate and ABB RobotStudio before any hardware decision.",
            "Safety by design with ISO 12100, ISO 13849, ISO/TS 15066 and IEC 60204-1, plus full BOM and cost analysis."
          ],
          de: [
            "Schneider-Electric-Zelle: Cobot, SPS, Kamera, HMI, SCADA und PC-Überwachung in einem Industrial-Ethernet-Netzwerk integriert.",
            "Virtuelle Inbetriebnahme in Siemens Process Simulate und ABB RobotStudio vor jeder Hardware-Entscheidung.",
            "Sicherheit von Anfang an nach ISO 12100, ISO 13849, ISO/TS 15066 und IEC 60204-1 sowie vollständige Stückliste und Kostenanalyse."
          ],
          es: [
            "Celda de Schneider Electric: cobot, PLC, cámara de visión, HMI, SCADA y supervisión por PC integrados en una sola red Industrial Ethernet.",
            "Puesta en marcha virtual en Siemens Process Simulate y ABB RobotStudio antes de cualquier decisión de hardware.",
            "Seguridad desde el diseño con ISO 12100, ISO 13849, ISO/TS 15066 e IEC 60204-1, además de BOM y análisis de costos completos."
          ]
        },
        value: {
          en: "Solutions that work in the real plant: fewer interface surprises during commissioning, and decisions that consider safety and cost from the start.",
          de: "Lösungen, die in der realen Anlage funktionieren: weniger Schnittstellen-Überraschungen bei der Inbetriebnahme und Entscheidungen, die Sicherheit und Kosten von Anfang an berücksichtigen.",
          es: "Soluciones que funcionan en la planta real: menos sorpresas de interfaz durante la puesta en marcha y decisiones que consideran seguridad y costos desde el inicio."
        }
      }
    ],

    /* ---------- Engineering projects (case studies) ---------- */
    projects: [
      /* ===================== 1. SCHNEIDER ELECTRIC ===================== */
      {
        id: "schneider",
        category: "automation",
        date: "06/2026",
        partner: { en: "Schneider Electric", de: "Schneider Electric", es: "Schneider Electric" },
        metric: { en: "-81.7% Cycle Time (5m → 55s)", de: "-81,7 % Taktzeit (5 Min. → 55 Sek.)", es: "-81,7 % tiempo de ciclo (5 min → 55 s)" },
        title: {
          en: "Automated Riveting & Vision Inspection Cell",
          de: "Automatisierte Niet- & Bildverarbeitungs-Prüfzelle",
          es: "Celda automatizada de remachado e inspección por visión"
        },
        summary: {
          en: "End-to-end automated cell integrating a Lexium cobot, PLC control, machine vision PASS/FAIL inspection, SCADA 4.0, and a Siemens Process Simulate digital twin.",
          de: "Vollautomatisierte Zelle mit Lexium-Cobot, SPS-Steuerung, kamerabasierter PASS/FAIL-Prüfung, SCADA 4.0 und digitalem Zwilling in Siemens Process Simulate.",
          es: "Celda totalmente automatizada que integra un cobot Lexium, control por PLC, inspección PASS/FAIL con visión artificial, SCADA 4.0 y un gemelo digital en Siemens Process Simulate."
        },
        tools: ["Lexium Cobot", "PLC Control (Modicon M221)", "Machine Vision", "Siemens Process Simulate", "SolidWorks", "HMI / SCADA 4.0", "Industrial Ethernet", "BOM"],
        media: imgs("schneider", 21).concat([
          { type: "youtube", id: "NbELefJ2_Fc" },
          { type: "youtube", id: "1nFTooqsyFY" },
          { type: "youtube", id: "4QpBhwm8xdo" },
          { type: "youtube", id: "bq22wg5t9aE" }
        ]),
        caseStudy: {
          challenge: {
            en: [
              "The CAFI riveting and inspection process was performed manually: operators placed the component, verified the rivets and inspected quality by eye.",
              "Manual riveting and visual checks required about 5 minutes per assembly and risked undetected missing rivets.",
              "The process depended on operator experience, offered limited real-time visibility and had low traceability."
            ],
            de: [
              "Der CAFI-Niet- und Prüfprozess erfolgte manuell: Bediener platzierten das Bauteil, kontrollierten die Nieten und prüften die Qualität per Sichtprüfung.",
              "Manuelles Nieten und Sichtprüfungen dauerten etwa 5 Minuten pro Bauteil und bargen das Risiko unentdeckter fehlender Nieten.",
              "Der Prozess war von der Erfahrung der Bediener abhängig, bot kaum Echtzeit-Transparenz und nur geringe Rückverfolgbarkeit."
            ],
            es: [
              "El proceso de remachado e inspección del CAFI se realizaba manualmente: los operadores colocaban el componente, verificaban los remaches e inspeccionaban la calidad a simple vista.",
              "El remachado y la revisión visual manual requerían unos 5 minutos por ensamble y existía el riesgo de no detectar remaches faltantes.",
              "El proceso dependía de la experiencia del operador, ofrecía poca visibilidad en tiempo real y una trazabilidad limitada."
            ]
          },
          objective: {
            en: [
              "Automate handling, riveting, inspection and sorting of the CAFI component in a single cell.",
              "Reduce cycle and inspection time while improving quality consistency.",
              "Provide real-time monitoring, decision support and traceability (Industry 4.0).",
              "Validate reachability, collision-free motion and cycle time digitally before physical commissioning."
            ],
            de: [
              "Automatisierung von Handhabung, Nieten, Prüfung und Sortierung des CAFI-Bauteils in einer Zelle.",
              "Reduzierung der Takt- und Prüfzeit bei gleichzeitig konstanterer Qualität.",
              "Echtzeit-Überwachung, Entscheidungsunterstützung und Rückverfolgbarkeit (Industrie 4.0).",
              "Digitale Validierung von Erreichbarkeit, kollisionsfreien Bewegungen und Taktzeit vor der realen Inbetriebnahme."
            ],
            es: [
              "Automatizar la manipulación, el remachado, la inspección y la clasificación del componente CAFI en una sola celda.",
              "Reducir el tiempo de ciclo y de inspección mejorando la consistencia de la calidad.",
              "Ofrecer monitoreo en tiempo real, apoyo a la toma de decisiones y trazabilidad (Industria 4.0).",
              "Validar digitalmente el alcance, los movimientos libres de colisiones y el tiempo de ciclo antes de la puesta en marcha física."
            ]
          },
          solution: {
            en: [
              "Six-step sequence: cobot pickup → placement in assembly fixture → automated riveting → vision & sensor inspection → PASS / NO PASS decision → final sorting and storage.",
              "Synchronized Lexium cobot (3 kg) and Modicon M221 PLC architecture with HMI 7″, inspection camera and PC supervision on one Industrial Ethernet switch (TCP/IP).",
              "Ladder-logic PLC program for safety, start/stop, robot signals and station sequencing; 24 VDC digital I/O and a safety circuit with emergency stop and safety relay.",
              "Machine vision model that detects all 5 required rivets: PASS continues production, FAIL sends the part to the scrap area.",
              "Custom robot gripper and part feeding system designed in SolidWorks.",
              "SCADA 4.0 dashboard with AI-based anomaly detection / predictive maintenance functions, alarms and data logging.",
              "Digital twin in Siemens Process Simulate, aligned with ISO/TS 15066, ISO 12100, ISO 13849 and IEC 60204-1."
            ],
            de: [
              "Sechsstufiger Ablauf: Aufnahme durch den Cobot → Ablage in der Montagevorrichtung → automatisches Nieten → Kamera- & Sensorprüfung → PASS/NO-PASS-Entscheidung → Sortierung und Lagerung.",
              "Synchronisierte Architektur aus Lexium-Cobot (3 kg) und Modicon-M221-SPS mit 7″-HMI, Prüfkamera und PC-Überwachung an einem Industrial-Ethernet-Switch (TCP/IP).",
              "SPS-Programm in Kontaktplan (KOP) für Sicherheit, Start/Stopp, Robotersignale und Stationsablauf; digitale 24-VDC-E/A und Sicherheitskreis mit Not-Halt und Sicherheitsrelais.",
              "Bildverarbeitungsmodell, das alle 5 geforderten Nieten erkennt: PASS läuft weiter, FAIL wird in den Ausschussbereich ausgeschleust.",
              "Maßgeschneiderter Robotergreifer und Zuführsystem in SolidWorks konstruiert.",
              "SCADA-4.0-Dashboard mit KI-basierter Anomalieerkennung / vorausschauender Wartung, Alarmen und Datenaufzeichnung.",
              "Digitaler Zwilling in Siemens Process Simulate, abgestimmt auf ISO/TS 15066, ISO 12100, ISO 13849 und IEC 60204-1."
            ],
            es: [
              "Secuencia de seis pasos: recogida con cobot → colocación en el fixture de ensamble → remachado automático → inspección por visión y sensores → decisión PASS / NO PASS → clasificación y almacenamiento final.",
              "Arquitectura sincronizada de cobot Lexium (3 kg) y PLC Modicon M221 con HMI de 7″, cámara de inspección y supervisión por PC en un switch Industrial Ethernet (TCP/IP).",
              "Programa PLC en lenguaje escalera para seguridad, arranque/paro, señales al robot y secuencia de estaciones; E/S digitales de 24 VDC y circuito de seguridad con paro de emergencia y relé de seguridad.",
              "Modelo de visión artificial que detecta los 5 remaches requeridos: PASS continúa en producción, FAIL envía la pieza al área de scrap.",
              "Gripper y sistema de alimentación de piezas diseñados a medida en SolidWorks.",
              "Dashboard SCADA 4.0 con detección de anomalías / mantenimiento predictivo basado en IA, alarmas y registro de datos.",
              "Gemelo digital en Siemens Process Simulate, alineado con ISO/TS 15066, ISO 12100, ISO 13849 e IEC 60204-1."
            ]
          },
          results: {
            en: [
              "Cycle time reduced from 5 minutes to an average of 55 seconds per part — 245 s less, ≈ -81.7%.",
              "Reliable detection of missing rivets and defective parts with automated PASS/FAIL classification and reject sorting.",
              "Less human intervention and real-time process visibility through SCADA and HMI.",
              "Deliverables: digital twin, system architecture and connection diagram, PLC and vision programs, full BOM, final presentation and demo videos.",
              "Proposed next steps: AI predictive maintenance, MES/ERP integration, cloud analytics and a multi-camera inspection system."
            ],
            de: [
              "Taktzeit von 5 Minuten auf durchschnittlich 55 Sekunden pro Teil reduziert — 245 s weniger, ≈ -81,7 %.",
              "Zuverlässige Erkennung fehlender Nieten und fehlerhafter Teile mit automatischer PASS/FAIL-Klassifizierung und Ausschleusung.",
              "Weniger manuelle Eingriffe und Echtzeit-Transparenz über SCADA und HMI.",
              "Ergebnisse: digitaler Zwilling, Systemarchitektur und Verdrahtungsplan, SPS- und Bildverarbeitungsprogramm, vollständige Stückliste, Abschlusspräsentation und Demovideos.",
              "Vorgeschlagene nächste Schritte: KI-gestützte vorausschauende Wartung, MES/ERP-Anbindung, Cloud-Analytik und Mehrkamera-Prüfsystem."
            ],
            es: [
              "Tiempo de ciclo reducido de 5 minutos a un promedio de 55 segundos por pieza — 245 s menos, ≈ -81,7 %.",
              "Detección fiable de remaches faltantes y piezas defectuosas con clasificación PASS/FAIL automática y separación de rechazos.",
              "Menor intervención humana y visibilidad del proceso en tiempo real mediante SCADA y HMI.",
              "Entregables: gemelo digital, arquitectura del sistema y diagrama de conexiones, programas de PLC y visión, BOM completo, presentación final y videos demostrativos.",
              "Próximos pasos propuestos: mantenimiento predictivo con IA, integración MES/ERP, analítica en la nube y sistema de inspección multicámara."
            ]
          },
          contribution: {
            en: [
              "Four-person engineering team in a challenge with Schneider Electric; the cell was developed jointly, with tasks shared and reviewed together.",
              "As a team, the six-step process, the PLC and cobot logic, the gripper and feeding system (SolidWorks) and the system architecture (HMI, SCADA 4.0, Industrial Ethernet) were defined, built and tested.",
              "The kinematics and cycle times were validated together in the Process Simulate digital twin, and the final presentation and demo videos were prepared as a team.",
              "Individual responsibility: the machine vision PASS/FAIL system and the complete Bill of Materials (BOM)."
            ],
            de: [
              "Vierköpfiges Ingenieurteam in einem Projekt mit Schneider Electric; die Zelle wurde gemeinsam entwickelt, Aufgaben wurden im Team verteilt und gegenseitig geprüft.",
              "Im Team wurden der sechsstufige Ablauf, die SPS- und Cobot-Logik, Greifer und Zuführsystem (SolidWorks) sowie die Systemarchitektur (HMI, SCADA 4.0, Industrial Ethernet) festgelegt, aufgebaut und getestet.",
              "Kinematik und Taktzeiten wurden gemeinsam im digitalen Zwilling (Process Simulate) validiert; Abschlusspräsentation und Demovideos entstanden im Team.",
              "Eigenverantwortlich: das PASS/FAIL-Bildverarbeitungssystem und die vollständige Stückliste (BOM)."
            ],
            es: [
              "Equipo de ingeniería de cuatro personas en un reto con Schneider Electric; la celda se desarrolló en conjunto, repartiendo y revisando las tareas entre todos.",
              "En equipo se definieron, elaboraron y probaron la secuencia de seis pasos, la lógica del PLC y del cobot, el gripper y el sistema de alimentación (SolidWorks) y la arquitectura del sistema (HMI, SCADA 4.0, Industrial Ethernet).",
              "La cinemática y los tiempos de ciclo se validaron en conjunto en el gemelo digital de Process Simulate, y la presentación final y los videos demostrativos se prepararon como equipo.",
              "Responsabilidad individual: el sistema de visión artificial PASS/FAIL y el BOM completo."
            ]
          },
          learnings: {
            en: [
              "Integrating heterogeneous industrial devices (cobot, PLC, camera, HMI, PC) with a clear signal and IP addressing plan.",
              "How virtual commissioning reduces implementation risk and speeds up layout and cycle-time decisions.",
              "Applying machine-safety standards (risk assessment, safety PLC circuits, collaborative robots) from the concept phase.",
              "Presenting technical results and trade-offs to an industrial partner."
            ],
            de: [
              "Integration heterogener Industriegeräte (Cobot, SPS, Kamera, HMI, PC) mit klarem Signal- und IP-Adressplan.",
              "Wie virtuelle Inbetriebnahme das Umsetzungsrisiko senkt und Layout- sowie Taktzeitentscheidungen beschleunigt.",
              "Anwendung von Maschinensicherheitsnormen (Risikobeurteilung, Sicherheits-SPS-Kreise, kollaborierende Roboter) bereits in der Konzeptphase.",
              "Präsentation technischer Ergebnisse und Abwägungen vor einem Industriepartner."
            ],
            es: [
              "Integrar dispositivos industriales heterogéneos (cobot, PLC, cámara, HMI, PC) con un plan claro de señales y direccionamiento IP.",
              "Cómo la puesta en marcha virtual reduce el riesgo de implementación y acelera las decisiones de layout y tiempo de ciclo.",
              "Aplicar normas de seguridad de máquinas (evaluación de riesgos, circuitos PLC de seguridad, robots colaborativos) desde la fase de concepto.",
              "Presentar resultados técnicos y sus compromisos (trade-offs) a un socio industrial."
            ]
          }
        }
      },

      /* ===================== 2. MANCHESTER ROBOTICS ===================== */
      {
        id: "manchester",
        category: "automation",
        date: "05/2026",
        partner: { en: "Manchester Robotics", de: "Manchester Robotics", es: "Manchester Robotics" },
        metric: { en: "Full 3D Cell, BOM & Safety Concept", de: "Komplette 3D-Zelle, BOM & Sicherheitskonzept", es: "Celda 3D completa, BOM y concepto de seguridad" },
        title: {
          en: "Automated Packaging Cell: Design & Simulation",
          de: "Automatisierte Verpackungszelle: Konstruktion & Simulation",
          es: "Celda automatizada de empaque: diseño y simulación"
        },
        summary: {
          en: "Complete robotic packaging and palletizing cell for Manchester Robotics' Puzzlebot (Jetson Edition) kits, designed and validated in ABB RobotStudio — robot reach and payload, conveyor layout and cycle time — together with SolidWorks fixtures, a machine-safety concept, a full BOM with CAPEX cost analysis and a final presentation to the industry partner.",
          de: "Komplette Roboter-Verpackungs- und Palettierzelle für die Puzzlebot-Kits (Jetson Edition) von Manchester Robotics, entworfen und validiert in ABB RobotStudio – Roboterreichweite und Traglast, Förderbandlayout und Taktzeit – inklusive SolidWorks-Vorrichtungen, Maschinensicherheitskonzept, vollständiger Stückliste mit CAPEX-Kostenanalyse und Abschlusspräsentation beim Industriepartner.",
          es: "Celda robótica completa de empaque y paletizado para los kits Puzzlebot (Jetson Edition) de Manchester Robotics, diseñada y validada en ABB RobotStudio — alcance y carga útil del robot, layout de bandas y tiempo de ciclo — junto con fixtures en SolidWorks, un concepto de seguridad de máquinas, un BOM completo con análisis de costos CAPEX y una presentación final al socio industrial."
        },
        tools: ["ABB RobotStudio", "SolidWorks", "Reach & Payload Analysis", "Palletizing & Conveyor Layout", "Safety Engineering", "BOM & CAPEX Analysis", "Project Planning"],
        media: imgs("manchester", 10).concat([{ type: "video", src: "assets/video/manchester-11.mp4" }]),
        caseStudy: {
          challenge: {
            en: [
              "Manchester Robotics needed an automated station to package its Puzzlebot (Jetson Edition) robot kits.",
              "The station had to meet strict cycle-time, payload and European/international machine-safety requirements while staying within budget targets.",
              "The partner needed something it could evaluate before investing in hardware: a layout, an equipment list and a cost estimate backed by simulation, not only a concept sketch."
            ],
            de: [
              "Manchester Robotics benötigte eine automatisierte Station zum Verpacken seiner Puzzlebot-Roboterkits (Jetson Edition).",
              "Die Station musste strenge Anforderungen an Taktzeit, Traglast sowie europäische/internationale Maschinensicherheit erfüllen und dabei die Budgetvorgaben einhalten.",
              "Der Partner brauchte eine Lösung, die sich vor einer Hardware-Investition bewerten lässt: Layout, Geräteliste und Kostenschätzung, abgesichert durch Simulation und nicht nur durch eine Konzeptskizze."
            ],
            es: [
              "Manchester Robotics necesitaba una estación automatizada para empacar sus kits de robot Puzzlebot (Jetson Edition).",
              "La estación debía cumplir estrictos requisitos de tiempo de ciclo, carga útil y seguridad de máquinas europeos e internacionales, sin salirse de los objetivos de presupuesto.",
              "El socio necesitaba algo que pudiera evaluar antes de invertir en hardware: un layout, una lista de equipos y una estimación de costos respaldados por simulación, y no solo un boceto conceptual."
            ]
          },
          objective: {
            en: [
              "Design a complete robotic packaging and palletizing cell and prove its feasibility in simulation before investing in hardware.",
              "Deliver layout, equipment selection, safety concept and a cost estimate the partner can use for decisions.",
              "Translate the partner's requirements (cycle time, payload, safety, budget) into measurable design criteria and verify them one by one."
            ],
            de: [
              "Eine komplette Roboter-Verpackungs- und Palettierzelle entwerfen und ihre Machbarkeit in der Simulation nachweisen, bevor in Hardware investiert wird.",
              "Layout, Geräteauswahl, Sicherheitskonzept und eine Kostenschätzung liefern, die der Partner für Entscheidungen nutzen kann.",
              "Die Anforderungen des Partners (Taktzeit, Traglast, Sicherheit, Budget) in messbare Auslegungskriterien übersetzen und einzeln überprüfen."
            ],
            es: [
              "Diseñar una celda robótica completa de empaque y paletizado y demostrar su viabilidad en simulación antes de invertir en hardware.",
              "Entregar layout, selección de equipos, concepto de seguridad y una estimación de costos que el socio pueda usar para tomar decisiones.",
              "Traducir los requisitos del socio (tiempo de ciclo, carga útil, seguridad, presupuesto) en criterios de diseño medibles y verificarlos uno por uno."
            ]
          },
          solution: {
            en: [
              "The complete packaging layout was designed and simulated in ABB RobotStudio: robot placement, conveyor routing, reach envelopes, palletizing and cycle-time optimization, with reach, payload and collision-free paths checked in the virtual cell.",
              "Industrial robots and peripheral equipment were selected against the reach, payload and cycle-time requirements.",
              "A comprehensive Bill of Materials (BOM) and a CAPEX cost analysis were produced, so the investment could be compared with the partner's budget targets.",
              "Custom part containers and a gravity feeder were modeled in SolidWorks and documented with 2D technical drawings.",
              "A complete cell safety concept was developed as part of the layout: physical guarding, safety light curtains and access points, signal towers and operating protocols.",
              "The project was organized with milestones, a schedule and cost targets, and progress was reviewed together as a team."
            ],
            de: [
              "Das komplette Verpackungslayout wurde in ABB RobotStudio entworfen und simuliert: Roboterplatzierung, Förderbandführung, Reichweiten, Palettierung und Taktzeitoptimierung; Reichweite, Traglast und kollisionsfreie Bahnen wurden in der virtuellen Zelle geprüft.",
              "Industrieroboter und Peripherie wurden anhand der Anforderungen an Reichweite, Traglast und Taktzeit ausgewählt.",
              "Eine umfassende Stückliste (BOM) und eine CAPEX-Kostenanalyse wurden erstellt, damit die Investition mit den Budgetvorgaben des Partners verglichen werden konnte.",
              "Individuelle Bauteilbehälter und ein Schwerkraft-Zuführer wurden in SolidWorks modelliert und mit technischen 2D-Zeichnungen dokumentiert.",
              "Ein vollständiges Sicherheitskonzept der Zelle wurde als Teil des Layouts erarbeitet: Schutzeinrichtungen, Lichtschranken und Zugänge, Signalsäulen und Betriebsprotokolle.",
              "Das Projekt wurde mit Meilensteinen, Zeitplan und Kostenzielen organisiert, und der Fortschritt wurde gemeinsam im Team überprüft."
            ],
            es: [
              "Se diseñó y simuló el layout completo de empaque en ABB RobotStudio: ubicación de robots, trayecto de bandas, alcance, paletizado y optimización del tiempo de ciclo, verificando en la celda virtual el alcance, la carga útil y las trayectorias libres de colisiones.",
              "Se seleccionaron robots y equipo periférico según los requisitos de alcance, carga útil y tiempo de ciclo.",
              "Se elaboraron un BOM completo y un análisis de costos CAPEX, de modo que la inversión pudiera compararse con los objetivos de presupuesto del socio.",
              "Se modelaron en SolidWorks contenedores de piezas y un alimentador por gravedad, y se documentaron con planos técnicos 2D.",
              "Se desarrolló un concepto de seguridad completo como parte del layout: protecciones físicas, cortinas de luz y puntos de acceso, torretas de señalización y protocolos de operación.",
              "El proyecto se organizó con hitos, calendario y objetivos de costos, y el avance se revisó en conjunto como equipo."
            ]
          },
          results: {
            en: [
              "Complete 3D packaging cell validated in simulation (reach, payload, collision-free paths).",
              "Deliverables: RobotStudio station and simulation video, SolidWorks parts and drawings, BOM with cost analysis, safety concept and final presentation to the industry partner.",
              "A traceable cost basis (BOM and CAPEX analysis) that lets the partner weigh the investment before purchasing equipment.",
              "Safety built into the layout from the start instead of being added afterwards.",
              "Solution presented by the team to the industry partner, explaining the design decisions and their trade-offs."
            ],
            de: [
              "Komplette 3D-Verpackungszelle in der Simulation validiert (Reichweite, Traglast, kollisionsfreie Bahnen).",
              "Ergebnisse: RobotStudio-Station und Simulationsvideo, SolidWorks-Bauteile und Zeichnungen, Stückliste mit Kostenanalyse, Sicherheitskonzept und Abschlusspräsentation beim Industriepartner.",
              "Eine nachvollziehbare Kostenbasis (Stückliste und CAPEX-Analyse), mit der der Partner die Investition vor dem Kauf der Anlagen abwägen kann.",
              "Sicherheit von Anfang an in das Layout integriert, statt sie nachträglich hinzuzufügen.",
              "Lösung vom Team beim Industriepartner präsentiert, einschließlich der Entwurfsentscheidungen und ihrer Abwägungen."
            ],
            es: [
              "Celda de empaque 3D completa validada en simulación (alcance, carga útil, trayectorias libres de colisiones).",
              "Entregables: estación de RobotStudio y video de simulación, piezas y planos en SolidWorks, BOM con análisis de costos, concepto de seguridad y presentación final al socio industrial.",
              "Una base de costos trazable (BOM y análisis CAPEX) que permite al socio valorar la inversión antes de comprar los equipos.",
              "La seguridad integrada en el layout desde el inicio, en lugar de añadirse después.",
              "Solución presentada por el equipo al socio industrial, explicando las decisiones de diseño y sus compromisos (trade-offs)."
            ]
          },
          contribution: {
            en: [
              "Team project in which the layout, equipment selection, safety concept and cost estimate were developed together.",
              "Worked with the team on the RobotStudio layout, the SolidWorks containers and feeder, and the BOM and cost analysis.",
              "Coordinated milestones, schedule and cost targets within the team, keeping technical scope, time and budget aligned.",
              "Presented the solution to the industry partner together with the team."
            ],
            de: [
              "Teamprojekt, in dem Layout, Gerätewahl, Sicherheitskonzept und Kostenschätzung gemeinsam erarbeitet wurden.",
              "Gemeinsam mit dem Team Mitarbeit am RobotStudio-Layout, an Behältern und Zuführer in SolidWorks sowie an Stückliste und Kostenanalyse.",
              "Koordination von Meilensteinen, Zeitplan und Kostenzielen im Team, damit technischer Umfang, Zeit und Budget aufeinander abgestimmt blieben.",
              "Gemeinsame Präsentation der Lösung beim Industriepartner."
            ],
            es: [
              "Proyecto en equipo en el que el layout, la selección de equipos, el concepto de seguridad y la estimación de costos se desarrollaron en conjunto.",
              "Trabajo con el equipo en el layout de RobotStudio, los contenedores y el alimentador en SolidWorks, y el BOM y el análisis de costos.",
              "Coordinación de hitos, calendario y objetivos de costos dentro del equipo, manteniendo alineados el alcance técnico, el tiempo y el presupuesto.",
              "Presentación de la solución al socio industrial junto con el equipo."
            ]
          },
          learnings: {
            en: [
              "Robot cell design and offline simulation in ABB RobotStudio.",
              "Translating customer requirements into a layout, equipment list and budget.",
              "Safety by design: guarding, access control and signaling as part of the layout, not an afterthought.",
              "Planning and presenting an engineering project to an external stakeholder.",
              "Keeping schedule, cost and technical scope aligned in a team project with an external client."
            ],
            de: [
              "Auslegung von Roboterzellen und Offline-Simulation in ABB RobotStudio.",
              "Kundenanforderungen in Layout, Geräteliste und Budget übersetzen.",
              "Sicherheit von Anfang an: Schutzeinrichtungen, Zugangskontrolle und Signalisierung als Teil des Layouts, nicht als Nachgedanke.",
              "Ein Ingenieurprojekt planen und gegenüber einem externen Stakeholder präsentieren.",
              "Zeitplan, Kosten und technischen Umfang in einem Teamprojekt mit externem Kunden aufeinander abstimmen."
            ],
            es: [
              "Diseño de celdas robóticas y simulación offline en ABB RobotStudio.",
              "Traducir los requisitos del cliente en un layout, una lista de equipos y un presupuesto.",
              "Seguridad desde el diseño: protecciones, control de acceso y señalización como parte del layout, no como un añadido posterior.",
              "Planificar y presentar un proyecto de ingeniería a un actor externo.",
              "Mantener alineados calendario, costos y alcance técnico en un proyecto en equipo con un cliente externo."
            ]
          }
        }
      },

      /* ===================== 3. ROS MOBILE ROBOT ===================== */
      {
        id: "ros-robot",
        category: "embedded",
        date: "01/2026 – 03/2026",
        partner: {
          en: "Academic Robotics • ROS",
          de: "Akademische Robotik • ROS",
          es: "Robótica académica • ROS"
        },
        metric: {
          en: "ROS + Gazebo • Puzzlebot Simulation",
          de: "ROS + Gazebo • Puzzlebot-Simulation",
          es: "ROS + Gazebo • Simulación del Puzzlebot"
        },
        title: {
          en: "Puzzlebot Simulation with ROS & Gazebo",
          de: "Puzzlebot-Simulation mit ROS & Gazebo",
          es: "Simulación del Puzzlebot con ROS y Gazebo"
        },
        summary: {
          en: "Simulation of the Puzzlebot differential-drive robot in ROS Noetic and Gazebo: launching the simulator, commanding velocity through ROS topics, reading wheel feedback, and testing different start positions and environments.",
          de: "Simulation des Puzzlebot-Roboters mit Differentialantrieb in ROS Noetic und Gazebo: Start des Simulators, Geschwindigkeitsvorgabe über ROS-Topics, Auslesen der Raddaten sowie Test verschiedener Startpositionen und Umgebungen.",
          es: "Simulación del robot de tracción diferencial Puzzlebot en ROS Noetic y Gazebo: arranque del simulador, envío de comandos de velocidad mediante tópicos de ROS, lectura de la retroalimentación de las ruedas y pruebas con distintas posiciones iniciales y entornos."
        },
        tools: ["ROS Noetic", "Gazebo", "Puzzlebot (MCR2)", "roslaunch / rostopic", "geometry_msgs/Twist", "Teleoperation", "Differential Drive"],
        media: imgs("ros-robot", 4),
        caseStudy: {
          challenge: {
            en: [
              "Test and understand the behavior of a differential-drive mobile robot before using real hardware, which requires a simulated robot with the same ROS topics as the physical one."
            ],
            de: [
              "Das Verhalten eines mobilen Roboters mit Differentialantrieb testen und verstehen, bevor reale Hardware zum Einsatz kommt – dafür braucht es einen simulierten Roboter mit denselben ROS-Topics wie der physische."
            ],
            es: [
              "Probar y entender el comportamiento de un robot móvil de tracción diferencial antes de usar hardware real, lo que requiere un robot simulado con los mismos tópicos de ROS que el físico."
            ]
          },
          objective: {
            en: [
              "Set up the Puzzlebot Gazebo simulator in a ROS workspace and verify that its topics are active.",
              "Control the robot by publishing velocity commands and through keyboard teleoperation.",
              "Read the wheel feedback and adapt the simulation (start position and environment) to different test scenarios."
            ],
            de: [
              "Den Puzzlebot-Gazebo-Simulator in einem ROS-Workspace einrichten und prüfen, dass die Topics aktiv sind.",
              "Den Roboter über Geschwindigkeitsbefehle und per Tastatur-Teleoperation steuern.",
              "Die Raddaten auslesen und die Simulation (Startposition und Umgebung) an unterschiedliche Testszenarien anpassen."
            ],
            es: [
              "Configurar el simulador Puzzlebot en Gazebo dentro de un workspace de ROS y verificar que sus tópicos estén activos.",
              "Controlar el robot publicando comandos de velocidad y mediante teleoperación con el teclado.",
              "Leer la retroalimentación de las ruedas y adaptar la simulación (posición inicial y entorno) a distintos escenarios de prueba."
            ]
          },
          solution: {
            en: [
              "Set up and compiled the ROS Noetic simulation environment (catkin workspace) with the official Puzzlebot packages.",
              "Controlled robot motion via linear and angular velocity commands (geometry_msgs/Twist) and keyboard teleoperation.",
              "Monitored real-time wheel velocity feedback (/wl, /wr) directly through ROS topics.",
              "Customized Gazebo test scenarios by adjusting the initial pose (x, y, θ) and loading multiple environments (obstacle avoidance, office, and arena)."
            ],
            de: [
              "Einrichtung und Kompilierung der ROS-Noetic-Simulationsumgebung (catkin-Workspace) mit den offiziellen Puzzlebot-Paketen.",
              "Bewegungssteuerung über lineare und Winkelgeschwindigkeits-Befehle (geometry_msgs/Twist) sowie Tastatur-Teleoperation.",
              "Echtzeit-Überwachung der Radgeschwindigkeiten (/wl, /wr) direkt über ROS-Topics.",
              "Anpassung der Gazebo-Testszenarien durch Konfiguration der Startpose (x, y, θ) und Laden verschiedener Umgebungen (Hindernisvermeidung, Büro und Arena)."
            ],
            es: [
              "Configuración y compilación del entorno de simulación en ROS Noetic (workspace de catkin) con los paquetes oficiales del Puzzlebot.",
              "Control de movimiento mediante comandos de velocidad lineal y angular (geometry_msgs/Twist) y teleoperación por teclado.",
              "Monitoreo en tiempo real de la retroalimentación de las ruedas (/wl, /wr) a través de tópicos de ROS.",
              "Personalización de escenarios en Gazebo ajustando la pose inicial (x, y, θ) y cargando distintos entornos de prueba (evasión de obstáculos, oficina y arena)."
            ]
          },
          results: {
            en: [
              "Fully working Puzzlebot simulation in Gazebo, controllable through topic commands and by keyboard.",
              "Wheel velocity feedback available through ROS topics for monitoring and analysis.",
              "A flexible test setup with multiple environments and start poses selectable by editing the launch file."
            ],
            de: [
              "Voll funktionsfähige Puzzlebot-Simulation in Gazebo, steuerbar über Topic-Befehle und per Tastatur.",
              "Raddaten-Rückmeldung über ROS-Topics für Überwachung und Analyse.",
              "Flexibler Testaufbau mit mehreren Umgebungen und Startpositionen, auswählbar durch Anpassen der Launch-Datei."
            ],
            es: [
              "Simulación del Puzzlebot completamente funcional en Gazebo, controlable mediante comandos por tópicos y con el teclado.",
              "Retroalimentación de la velocidad de las ruedas disponible en tópicos de ROS para monitoreo y análisis.",
              "Un entorno de pruebas flexible con varios mundos y posiciones iniciales que se eligen editando el archivo launch."
            ]
          },
          contribution: {
            en: [
              "Setup, testing and use of the simulator and its ROS topics, as described above."
            ],
            de: [
              "Einrichtung, Test und Nutzung des Simulators und seiner ROS-Topics, wie oben beschrieben."
            ],
            es: [
              "Configuración, pruebas y uso del simulador y de sus tópicos de ROS, como se describe arriba."
            ]
          },
          learnings: {
            en: [
              "ROS concepts in practice: workspaces, packages, launch files, nodes, topics and messages (Twist, Float32).",
              "Differential-drive control through linear and angular velocity commands.",
              "Using simulation to test robot behavior safely before working on real hardware.",
              "Configuring Gazebo environments and launch parameters to build repeatable test scenarios."
            ],
            de: [
              "ROS-Konzepte in der Praxis: Workspaces, Pakete, Launch-Dateien, Nodes, Topics und Nachrichten (Twist, Float32).",
              "Steuerung eines Differentialantriebs über lineare und Winkelgeschwindigkeits-Befehle.",
              "Simulation nutzen, um das Roboterverhalten sicher zu testen, bevor reale Hardware zum Einsatz kommt.",
              "Gazebo-Umgebungen und Launch-Parameter konfigurieren, um wiederholbare Testszenarien aufzubauen."
            ],
            es: [
              "Conceptos de ROS en la práctica: workspaces, paquetes, archivos launch, nodos, tópicos y mensajes (Twist, Float32).",
              "Control de tracción diferencial mediante comandos de velocidad lineal y angular.",
              "Usar la simulación para probar el comportamiento del robot de forma segura antes de trabajar con hardware real.",
              "Configurar entornos de Gazebo y parámetros de lanzamiento para construir escenarios de prueba repetibles."
            ]
          }
        }
      },

      /* ===================== 4. JOHN DEERE ===================== */
      {
        id: "johndeere",
        category: "embedded",
        date: "12/2025",
        partner: { en: "John Deere", de: "John Deere", es: "John Deere" },
        metric: { en: "Fuzzy-Logic Control + Live Telemetry GUI", de: "Fuzzy-Logic-Regelung + Echtzeit-Telemetrie", es: "Control con lógica difusa + telemetría en vivo" },
        title: {
          en: "Autonomous Vehicle with Fuzzy Control & Telemetry",
          de: "Autonomes Fahrzeug mit Fuzzy-Regelung & Telemetrie",
          es: "Vehículo autónomo con control difuso y telemetría"
        },
        summary: {
          en: "STM32 Nucleo-F411RE autonomous vehicle featuring IMU-assisted fuzzy-logic heading/speed control, ultrasonic emergency braking, and real-time Bluetooth telemetry.",
          de: "Autonomes Fahrzeug auf STM32 Nucleo-F411RE-Basis mit IMU-gestützter Fuzzy-Logic-Regelung, Ultraschall-Notbremsung und Echtzeit-Bluetooth-Telemetrie.",
          es: "Vehículo autónomo basado en STM32 Nucleo-F411RE con control de rumbo/velocidad por lógica difusa asistido por IMU, frenado de emergencia ultrasónico y telemetría Bluetooth en tiempo real."
        },
        tools: ["STM32 Nucleo-F411RE", "Fuzzy Logic Control", "MPU6050 IMU", "Ultrasonic Sensors", "Bluetooth HM-10", "Telemetry GUI"],
        media: imgs("johndeere", 9).concat([
          { type: "video", src: "assets/video/johndeere-10.mp4" },
          { type: "video", src: "assets/video/johndeere-11.mp4" }
        ]),
        caseStudy: {
          challenge: {
            en: ["Maintain a stable trajectory and speed across varying surface conditions without complex mathematical plant models, while streaming live diagnostics to an operator station."],
            de: ["Stabile Kurs- und Geschwindigkeitsregelung auf unterschiedlichen Untergründen ohne komplexes mathematisches Streckenmodell bei gleichzeitiger Live-Diagnose an einer Bedienstation."],
            es: ["Mantener una trayectoria y velocidad estables en distintas superficies sin modelos matemáticos complejos de la planta, transmitiendo al mismo tiempo diagnósticos en vivo a una estación de operador."]
          },
          objective: {
            en: [
              "Develop an autonomous scale vehicle with robust heading and speed control.",
              "Add automatic emergency braking and a real-time telemetry interface for monitoring."
            ],
            de: [
              "Entwicklung eines autonomen Modellfahrzeugs mit robuster Kurs- und Geschwindigkeitsregelung.",
              "Ergänzung einer automatischen Notbremsung und einer Echtzeit-Telemetrieoberfläche zur Überwachung."
            ],
            es: [
              "Desarrollar un vehículo autónomo a escala con control robusto de rumbo y velocidad.",
              "Añadir frenado de emergencia automático y una interfaz de telemetría en tiempo real para el monitoreo."
            ]
          },
          solution: {
            en: [
              "An autonomous differential-drive scale vehicle was built around the STM32 Nucleo-F411RE microcontroller.",
              "A fuzzy-logic controller for speed and heading stabilization was designed and tuned using 6-axis IMU (MPU6050) motion feedback.",
              "Ultrasonic distance sensors were integrated for collision detection and automatic emergency braking.",
              "A real-time graphical telemetry interface via Bluetooth (HM-10) was developed to monitor heading, velocity and sensor states."
            ],
            de: [
              "Ein autonomes Modellfahrzeug mit Differentialantrieb wurde rund um den Mikrocontroller STM32 Nucleo-F411RE aufgebaut.",
              "Ein Fuzzy-Logik-Regler zur Stabilisierung von Geschwindigkeit und Fahrtrichtung wurde entworfen und abgestimmt, mit Bewegungsdaten einer 6-Achsen-IMU (MPU6050) als Rückführung.",
              "Ultraschall-Abstandssensoren wurden für Kollisionserkennung und automatische Notbremsung integriert.",
              "Eine grafische Echtzeit-Telemetrieoberfläche über Bluetooth (HM-10) wurde entwickelt, um Fahrtrichtung, Geschwindigkeit und Sensorzustände zu überwachen."
            ],
            es: [
              "Se construyó un vehículo autónomo a escala de tracción diferencial basado en el microcontrolador STM32 Nucleo-F411RE.",
              "Se diseñó y sintonizó un controlador de lógica difusa para estabilizar la velocidad y el rumbo, con la retroalimentación de movimiento de una IMU de 6 ejes (MPU6050).",
              "Se integraron sensores ultrasónicos de distancia para la detección de colisiones y el frenado de emergencia automático.",
              "Se desarrolló una interfaz gráfica de telemetría en tiempo real por Bluetooth (HM-10) para monitorear rumbo, velocidad y estado de los sensores."
            ]
          },
          results: {
            en: [
              "Stable autonomous driving with heading and speed control, automatic emergency braking and live telemetry (see demo videos)."
            ],
            de: [
              "Stabile autonome Fahrt mit Kurs- und Geschwindigkeitsregelung, automatischer Notbremsung und Live-Telemetrie (siehe Demovideos)."
            ],
            es: [
              "Conducción autónoma estable con control de rumbo y velocidad, frenado de emergencia automático y telemetría en vivo (ver videos demostrativos)."
            ]
          },
          contribution: {
            en: [
              "Team project in which the vehicle's hardware, control, sensing and telemetry were developed together.",
              "Took part in the fuzzy-logic controller design and tuning and in the sensor and telemetry integration, as described above."
            ],
            de: [
              "Teamprojekt, in dem Hardware, Regelung, Sensorik und Telemetrie des Fahrzeugs gemeinsam entwickelt wurden.",
              "Mitarbeit an Entwurf und Abstimmung des Fuzzy-Logik-Reglers sowie an der Integration von Sensorik und Telemetrie, wie oben beschrieben."
            ],
            es: [
              "Proyecto en equipo en el que el hardware, el control, la sensórica y la telemetría del vehículo se desarrollaron en conjunto.",
              "Participación en el diseño y la sintonización del controlador de lógica difusa y en la integración de sensores y telemetría, como se describe arriba."
            ]
          },
          learnings: {
            en: [
              "Designing and tuning fuzzy-logic controllers when no exact plant model is available.",
              "Using IMU data for motion feedback and fusing multiple sensors on an embedded target.",
              "Real-time embedded programming on STM32 and wireless telemetry for diagnostics."
            ],
            de: [
              "Entwurf und Abstimmung von Fuzzy-Logic-Reglern ohne exaktes Streckenmodell.",
              "Nutzung von IMU-Daten als Bewegungsrückmeldung und Kombination mehrerer Sensoren auf einem Embedded-System.",
              "Echtzeit-Embedded-Programmierung auf STM32 und drahtlose Telemetrie zur Diagnose."
            ],
            es: [
              "Diseñar y sintonizar controladores de lógica difusa cuando no existe un modelo exacto de la planta.",
              "Usar datos de IMU como retroalimentación de movimiento y combinar varios sensores en un sistema embebido.",
              "Programación embebida en tiempo real en STM32 y telemetría inalámbrica para diagnóstico."
            ]
          }
        }
      },

      /* ===================== 5. LIGHTMOVE EXOSKELETON ===================== */
      {
        id: "lightmove",
        category: "cad",
        date: "06/2025",
        partner: { en: "Ergonomic Design", de: "Ergonomisches Design", es: "Diseño ergonómico" },
        metric: { en: "SolidWorks CAD + 3D Printed PLA Prototype", de: "SolidWorks CAD + 3D-gedruckter PLA-Prototyp", es: "CAD en SolidWorks + prototipo impreso en 3D (PLA)" },
        title: {
          en: "“LightMove” Wearable Industrial Exoskeleton",
          de: "„LightMove“ Tragbares Industrie-Exoskelett",
          es: "“LightMove”: exoesqueleto industrial portátil"
        },
        summary: {
          en: "Lightweight wearable mechanical support designed in SolidWorks and 3D printed in PLA to reduce lower-back fatigue for workers standing for extended shifts.",
          de: "Leichtes tragbares Exoskelett, konstruiert in SolidWorks und 3D-gedruckt in PLA zur Entlastung von Industriearbeitern bei langen Stehzeiten.",
          es: "Soporte mecánico portátil y ligero, diseñado en SolidWorks e impreso en 3D en PLA, para reducir la fatiga lumbar de trabajadores que permanecen de pie durante turnos largos."
        },
        tools: ["SolidWorks", "3D Printing (PLA)", "Ergonomic Design", "Mechanical Prototyping", "Human Factors"],
        media: imgs("lightmove", 17),
        caseStudy: {
          challenge: {
            en: ["Industrial assembly workers who stand for long hours face musculoskeletal strain, yet bulky active exoskeletons restrict natural movement and comfort."],
            de: ["Industriemitarbeiter, die lange stehen, leiden unter körperlicher Belastung, während schwere aktive Exoskelette die natürliche Bewegungsfreiheit und den Komfort einschränken."],
            es: ["Los trabajadores de ensamble que pasan muchas horas de pie sufren carga musculoesquelética, pero los exoesqueletos activos voluminosos limitan el movimiento natural y la comodidad."]
          },
          objective: {
            en: ["Design a lightweight, passive wearable support that relieves posture load while allowing unrestricted walking and bending."],
            de: ["Konstruktion einer leichten, passiven tragbaren Stütze, die die Haltung entlastet und dennoch uneingeschränktes Gehen und Beugen erlaubt."],
            es: ["Diseñar un soporte portátil pasivo y ligero que alivie la carga postural y permita caminar y agacharse sin restricciones."]
          },
          solution: {
            en: [
              "An ergonomic requirement analysis was carried out, balancing structural posture support with unrestricted walking and bending mobility.",
              "The design evolved from hand sketches to modular mechanical joints and load-bearing frame components in SolidWorks.",
              "The structural parts were fabricated by 3D printing (PLA) and integrated with padding and an adjustable posture-correcting harness."
            ],
            de: [
              "Eine ergonomische Anforderungsanalyse wurde durchgeführt, die strukturelle Haltungsunterstützung und uneingeschränkte Geh- und Beugebeweglichkeit in Einklang bringt.",
              "Der Entwurf entwickelte sich von Handskizzen zu modularen mechanischen Gelenken und tragenden Rahmenbauteilen in SolidWorks.",
              "Die tragenden Teile wurden im 3D-Druck (PLA) gefertigt und mit Polsterung und einem verstellbaren, haltungskorrigierenden Gurt kombiniert."
            ],
            es: [
              "Se realizó un análisis de requisitos ergonómicos que equilibra el soporte postural estructural con la libertad para caminar y agacharse.",
              "El diseño evolucionó de bocetos a mano a articulaciones mecánicas modulares y componentes de marco de carga en SolidWorks.",
              "Las piezas estructurales se fabricaron por impresión 3D (PLA) y se integraron con acolchado y un arnés ajustable que corrige la postura."
            ]
          },
          results: {
            en: [
              "Functional wearable prototype that supports a semi-seated posture and folds away for walking.",
              "Project presented with poster and prototype stand at the Expo Ingenierías engineering fair (under the name “Exosupport”)."
            ],
            de: [
              "Funktionsfähiger tragbarer Prototyp, der eine halbsitzende Haltung unterstützt und sich beim Gehen wegklappen lässt.",
              "Projekt mit Poster und Prototyp-Stand auf der Ingenieurmesse Expo Ingenierías präsentiert (unter dem Namen „Exosupport“)."
            ],
            es: [
              "Prototipo portátil funcional que soporta una postura semisentada y se pliega para caminar.",
              "Proyecto presentado con póster y stand de prototipo en la feria Expo Ingenierías (con el nombre “Exosupport”)."
            ]
          },
          contribution: {
            en: [
              "Team project in which the ergonomic analysis, the SolidWorks model and the 3D-printed prototype were developed together.",
              "Took part in the analysis, the SolidWorks modeling and the prototyping as described above."
            ],
            de: [
              "Teamprojekt, in dem ergonomische Analyse, SolidWorks-Modell und 3D-gedruckter Prototyp gemeinsam entstanden.",
              "Mitarbeit an Analyse, SolidWorks-Konstruktion und Prototypenbau, wie oben beschrieben."
            ],
            es: [
              "Proyecto en equipo en el que el análisis ergonómico, el modelo en SolidWorks y el prototipo impreso en 3D se desarrollaron en conjunto.",
              "Participación en el análisis, el modelado en SolidWorks y la elaboración del prototipo, como se describe arriba."
            ]
          },
          learnings: {
            en: [
              "Human-centered design: turning ergonomic requirements into mechanical geometry.",
              "Designing parts for additive manufacturing (orientation, tolerances, strength of PLA).",
              "Fast iteration from sketch to CAD to physical prototype, and presenting results to a public audience."
            ],
            de: [
              "Menschzentrierte Konstruktion: ergonomische Anforderungen in mechanische Geometrie übersetzen.",
              "Konstruktion für additive Fertigung (Orientierung, Toleranzen, Festigkeit von PLA).",
              "Schnelle Iteration von der Skizze über CAD zum physischen Prototyp sowie Präsentation vor Publikum."
            ],
            es: [
              "Diseño centrado en las personas: convertir requisitos ergonómicos en geometría mecánica.",
              "Diseño de piezas para manufactura aditiva (orientación, tolerancias, resistencia del PLA).",
              "Iteración rápida de boceto a CAD y a prototipo físico, y presentación de resultados ante público."
            ]
          }
        }
      },

      /* ===================== 6. ELECTROMAGNETIC MOTOR ===================== */
      {
        id: "foundations",
        category: "cad",
        date: "05/2024",
        partner: {
          en: "Electromechanics",
          de: "Elektromechanik",
          es: "Electromecánica"
        },
        metric: {
          en: "Functional DC Motor + Efficiency Tests",
          de: "Funktionsfähiger Gleichstrommotor + Wirkungsgradtests",
          es: "Motor de CD funcional + pruebas de eficiencia"
        },
        title: {
          en: "Electromagnetic Motor",
          de: "Elektromagnetischer Motor",
          es: "Motor electromagnético"
        },
        summary: {
          en: "Functional electric motor built from scratch with hand-wound coils, including measurements of magnetic field, RPM, torque and efficiency compared against theory.",
          de: "Von Grund auf gebauter, funktionsfähiger Elektromotor mit handgewickelten Spulen, inklusive Messung von Magnetfeld, Drehzahl, Drehmoment und Wirkungsgrad im Vergleich zur Theorie.",
          es: "Motor eléctrico funcional construido desde cero con bobinas devanadas a mano, con mediciones de campo magnético, RPM, par y eficiencia comparadas con la teoría."
        },
        tools: ["Electromagnetism", "Motor Testing", "Coil Winding", "3D Printing", "Hardware Assembly", "Measurement & Analysis"],
        media: imgs("foundations", 15).concat([{ type: "video", src: "assets/video/foundations-16.mp4" }]),
        caseStudy: {
          challenge: {
            en: [
              "Translate core electromagnetic principles into a working physical prototype verified through quantitative bench testing."
            ],
            de: [
              "Elektromagnetische Grundlagen in einen funktionsfähigen physischen Prototyp übertragen und messtechnisch validieren."
            ],
            es: [
              "Llevar los principios básicos del electromagnetismo a un prototipo físico funcional, verificado mediante pruebas cuantitativas en banco."
            ]
          },
          objective: {
            en: [
              "Build a functional DC motor from scratch and compare theoretical and experimental values."
            ],
            de: [
              "Einen funktionsfähigen Gleichstrommotor von Grund auf bauen und theoretische mit gemessenen Werten vergleichen."
            ],
            es: [
              "Construir un motor de CD funcional desde cero y comparar valores teóricos y experimentales."
            ]
          },
          solution: {
            en: [
              "The rotor/stator geometry was designed, the coils were wound (120 turns, 60 per coil), the commutator was assembled and 3D-printed supports were mounted on a wooden base with permanent magnets and bearings.",
              "Ohm's, Ampère's, Biot-Savart and Lenz's laws were applied to calculate magnetic field, flux, torque and EMF.",
              "The magnetic field was measured without current/magnets, with magnets and with current + magnets, and the three cases were compared."
            ],
            de: [
              "Rotor-/Statorgeometrie wurden entworfen, die Spulen gewickelt (120 Windungen, 60 pro Spule), der Kommutator montiert und 3D-gedruckte Halterungen mit Permanentmagneten und Lagern auf einer Holzbasis befestigt.",
              "Ohmsches, Ampèresches, Biot-Savart- und Lenzsches Gesetz wurden zur Berechnung von Magnetfeld, Fluss, Drehmoment und induzierter Spannung angewendet.",
              "Das Magnetfeld wurde ohne Strom/Magnete, mit Magneten und mit Strom + Magneten gemessen und die drei Fälle verglichen."
            ],
            es: [
              "Se diseñó la geometría de rotor y estator, se bobinaron las bobinas (120 vueltas, 60 por bobina), se ensambló el conmutador y se montaron soportes impresos en 3D sobre una base de madera con imanes permanentes y rodamientos.",
              "Se aplicaron las leyes de Ohm, Ampère, Biot-Savart y Lenz para calcular campo magnético, flujo, par y fuerza electromotriz.",
              "Se midió el campo magnético sin corriente ni imanes, con imanes y con corriente + imanes, y se compararon los tres casos."
            ]
          },
          results: {
            en: [
              "Working motor operated at 6.8 V and 4.96 A; measured magnetic field of -2.227 mT.",
              "Measured RPM, torque and electrical efficiency; deviations between theoretical and experimental values traced back mainly to the simplified geometry used in the theoretical field calculation."
            ],
            de: [
              "Funktionsfähiger Motor, betrieben bei 6,8 V und 4,96 A; gemessenes Magnetfeld von -2,227 mT.",
              "Drehzahl, Drehmoment und elektrischer Wirkungsgrad wurden gemessen; Abweichungen zwischen Theorie und Messung ließen sich hauptsächlich auf die vereinfachte Geometrie in der theoretischen Feldberechnung zurückführen."
            ],
            es: [
              "Motor funcional operando a 6,8 V y 4,96 A; campo magnético medido de -2,227 mT.",
              "Se midieron RPM, par y eficiencia eléctrica; las desviaciones entre valores teóricos y experimentales se atribuyeron principalmente a la geometría simplificada usada en el cálculo teórico del campo."
            ]
          },
          contribution: {
            en: [
              "Coil winding, assembly, measurements and calculations for the motor."
            ],
            de: [
              "Spulenwicklung, Montage, Messungen und Berechnungen für den Motor."
            ],
            es: [
              "Bobinado, ensamble, mediciones y cálculos del motor."
            ]
          },
          learnings: {
            en: [
              "Seeing electromagnetic laws work (and deviate) in real hardware.",
              "Planning measurements and critically comparing theory with experiment."
            ],
            de: [
              "Elektromagnetische Gesetze in realer Hardware erleben – samt Abweichungen.",
              "Messungen planen und Theorie und Experiment kritisch vergleichen."
            ],
            es: [
              "Ver cómo funcionan (y se desvían) las leyes electromagnéticas en hardware real.",
              "Planear mediciones y comparar críticamente la teoría con el experimento."
            ]
          }
        }
      }
    ],

    /* ---------- Certificates ----------
       status: "verified" | "progress" | "pending"
       file:   path to PDF/image in assets/certificates/  (null = "available on request")
    */
    certificates: {
      languages: [
        {
          name: { en: "German — Goethe-Zertifikat B1", de: "Deutsch — Goethe-Zertifikat B1", es: "Alemán — Goethe-Zertifikat B1" },
          issuer: "Goethe-Institut",
          level: "B1 (CEFR)",
          date: "2026",
          status: "verified",
          description: {
            en: "Independent use of German in study, work and everyday situations.",
            de: "Selbstständige Sprachverwendung in Studium, Beruf und Alltag.",
            es: "Uso independiente del alemán en el estudio, el trabajo y la vida diaria."
          },
          file: null
        },
        {
          name: { en: "German — Intensive Course B2.1", de: "Deutsch — Intensivkurs B2.1", es: "Alemán — Curso intensivo B2.1" },
          issuer: "Hochschule Harz",
          level: "B2.1",
          date: "2026",
          status: "verified",
          description: {
            en: "First half of the intensive B2 course completed and certified; currently continuing towards B2.",
            de: "Erste Hälfte des intensiven B2-Kurses abgeschlossen und zertifiziert; derzeit Fortsetzung bis B2.",
            es: "Primera mitad del curso intensivo B2 completada y certificada; actualmente avanzando hacia B2."
          },
          file: null
        },
        {
          name: { en: "English — TOEFL", de: "Englisch — TOEFL", es: "Inglés — TOEFL" },
          issuer: "ETS",
          level: "B2",
          date: "2026",
          status: "verified",
          description: {
            en: "Professional working proficiency for technical documentation, meetings and presentations.",
            de: "Verhandlungssichere Kenntnisse für technische Dokumentation, Meetings und Präsentationen.",
            es: "Dominio profesional para documentación técnica, reuniones y presentaciones."
          },
          file: null
        }
      ],
      technical: [
        {
          name: { en: "UR e-Series Core Track", de: "UR e-Series Core Track", es: "UR e-Series Core Track" },
          issuer: "Universal Robots Academy",
          level: "e-Series",
          date: "2025",
          status: "verified",
          description: {
            en: "Cobot kinematics, TCP configuration, safety planes & PolyScope programming.",
            de: "Cobot-Kinematik, TCP-Konfiguration, Sicherheitsbereiche & PolyScope-Programmierung.",
            es: "Cinemática de cobots, configuración del TCP, planos de seguridad y programación en PolyScope."
          },
          file: null
        },
        {
          name: { en: "UR e-Series Professional", de: "UR e-Series Professional", es: "UR e-Series Professional" },
          issuer: "Universal Robots Academy",
          level: "e-Series",
          date: "2026",
          status: "verified",
          description: {
            en: "Advanced scripting, fieldbus communication, force control & palletizing.",
            de: "Erweitertes Scripting, Feldbus-Kommunikation, Kraftregelung & Palettieren.",
            es: "Scripting avanzado, comunicación por bus de campo, control de fuerza y paletizado."
          },
          file: null
        },
        {
          name: { en: "UR Application Track", de: "UR Application Track", es: "UR Application Track" },
          issuer: "Universal Robots Academy",
          level: "e-Series",
          date: "2026",
          status: "verified",
          description: {
            en: "End-of-arm tooling selection, machine tending & industrial cell deployment.",
            de: "Greiferauswahl, Maschinenbeschickung & industrielle Zellenintegration.",
            es: "Selección de herramientas de efector final, alimentación de máquinas e implementación de celdas industriales."
          },
          file: null
        }
      ]
    }
  };
})();
