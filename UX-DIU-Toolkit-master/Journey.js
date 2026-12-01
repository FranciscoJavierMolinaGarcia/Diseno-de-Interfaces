/*******************************************/
/*             JOURNEY.JS                  */
/*     Datos para USER JOURNEY MAP         */   
/*          [DIU] UX Toolkit v1.0 2019     */                        
/*          ver 1.1 26/Feb/2022            */
/*******************************************/
    
/****  README:       */
/****  v.1.1 Incluye nombre de tu grupo de prácticas (Grupo.ID), curso académico y enlace a github ***/
/****  Modifica los datos para los Journey Map (uno para cada Persona)  */
/****  Usa los 6 pasos y sigue las instrucciones */   
/****  Las imagenes para  'Photo', 'feelX', 'imaX' están en carpeta ./photos **/
/****  Si se usan nuevas imágenes se deben añadir a esa carpeta **/
/****  Los valores de rating están entre 1..5 **/
/****  recursos de imágenes:  https://www.vectorstock.com/royalty-free-vectors/vectors-by_zdeneksasek ***/




angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) { 
		$scope.Grupo_ID ="DIU1.ABCDEF";
        $scope.Curso ="2021/22";
        $scope.Github_ID ="https://github.com/mgea/UX-DIU-Toolkit";
        
		$scope.JourneyIndex = 0;
        
        $scope.Journeys = [
			{		
                
                /*************************************/
                /**** PRIMER USER JOURNEY MAP  *******/
                /*** Cambiar datos             *******/
                /*************************************/
                
				Id: 0,
                Name: "Zarquiel",
                Photo: "man.png",

                /*** PASO #1: INSPIRACIÓN ***/
                goal1: "Quiere farmear suficientes recursos para conseguir 700 gachas en el juego al que juega",
                touch1: "Agenda personal",
                feel1: "4",
                con1: "Quiere calcular cuántas horas puede jugar al día y qué actividades le dan más gachas o recursos para conseguirlas",
                ima1: "cartoon-planning.png",

                /*** PASO #2: DECISIÓN ***/
                goal2: "Busca en internet las mejores rutas, misiones y eventos para farmear gachas rápidamente",
                touch2: "Móvil",
                feel2: "2",
                con2: "Encuentra demasiadas guías, vídeos y opiniones distintas; no sabe qué método es realmente el más rentable",
                ima2: "cartoon-PCangry.png",

                /*** PASO #3: ACTÚA ***/
                goal3: "Decide farmear misiones diarias, eventos y zonas con buena recompensa para acumular recursos",
                touch3: "Móvil (guías y eventos)",
                feel3: "3",
                con3: "Está preocupado porque algunos eventos tienen tiempo limitado y no quiere perder oportunidades de conseguir más gachas",
                ima3: "cartoon-phone.png",

                /*** PASO #4: OBSERVA ***/
                goal4: "Sus amigos le recomiendan una página para seguir el progreso de sus recursos y tiradas",
                touch4: "Ordenador",
                feel4: "4",
                con4: "Consulta cuántos recursos lleva, cuántas gachas puede obtener y qué le falta para llegar a las 700; también compara rutas de farmeo",
                ima4: "cartoon-PCtyping.png",

                /*** PASO #5: ANALIZA ***/
                goal5: "Encuentra tres métodos de farmeo que encajan con el tiempo que tiene disponible",
                touch5: "Móvil (WhatsApp)",
                feel5: "2",
                con5: "Pregunta a sus amigos por WhatsApp cuál método les funciona mejor, pero no responden y tiene que decidir rápido antes de que termine el evento",
                ima5: "cartoon-phoning.png",

                /*** PASO #6: CONCLUSIÓN ***/
                goal6: "Consigue acumular recursos para varias gachas, pero todavía le faltan muchas para llegar a las 700",
                touch6: "Ordenador",
                feel6: "3",
                con6: "Necesita una herramienta mejor para planificar sus sesiones, controlar su progreso y saber exactamente cuánto le falta para las 700 gachas",
                ima6: "cartoon-resting.png",
                                
			},
			{	
                /*************************************/
                /**** SEGUNDO USER JOURNEY MAP *******/
                /***      Cambiar datos        *******/
                /*************************************/
                
				Id: 1,
                Name: "Nico",
                Photo: "woman.png",

                /*** PASO #1: INSPIRACIÓN ***/
                goal1: "Quiere meterle muchas horas a World of Warcraft y aprovechar mejor su tiempo jugando",
                touch1: "Agenda personal",
                feel1: "5",
                con1: "Quiere organizar misiones, mazmorras, subida de nivel y quedadas con su hermandad, pero no sabe cuánto tiempo puede dedicar cada día",
                ima1: "cartoon-going.png",

                /*** PASO #2: DECISIÓN ***/
                goal2: "Busca una herramienta o aplicación para planificar sus sesiones de WoW y sus objetivos dentro del juego",
                touch2: "Ordenador (navegador)",
                feel2: "4",
                con2: "Encuentra guías, addons y webs sueltas, pero la información está repartida y no le ayuda a organizar su semana",
                ima2: "cartoon-teamthinking.png",

                /*** PASO #3: ACTÚA ***/
                goal3: "Prueba a organizar sus partidas con notas en el móvil y el calendario del juego",
                touch3: "Móvil (notas y calendario)",
                feel3: "2",
                con3: "Se le olvida apuntar las quedadas de hermandad y pierde sesiones de banda o mazmorras importantes",
                ima3: "cartoon-phoningangry.png",

                /*** PASO #4: OBSERVA ***/
                goal4: "Busca una aplicación donde pueda guardar personajes, objetivos, horarios y actividades de WoW",
                touch4: "Móvil (webapp)",
                feel4: "2",
                con4: "Las opciones que encuentra no permiten ver de forma clara sus personajes, sus metas semanales ni las quedadas con la hermandad",
                ima4: "cartoon-phone-street.png",

                /*** PASO #5: ANALIZA ***/
                goal5: "Crea una cuenta en una aplicación para planificar sus sesiones de WoW",
                touch5: "Ordenador (webapp)",
                feel5: "3",
                con5: "El registro le pide muchos datos y la interfaz le resulta poco clara, aunque ve que podría ser útil si funcionara bien",
                ima5: "cartoon-phone-sitting.png",

                /*** PASO #6: CONCLUSIÓN ***/
                goal6: "Consigue organizar mejor sus horas de juego, pero sigue necesitando una herramienta más completa",
                touch6: "Ordenador (planificación guardada)",
                feel6: "2",
                con6: "Puede apuntar algunas sesiones, pero quiere ver sus personajes, progresos, objetivos semanales y quedadas de hermandad todo en un mismo sitio",
                ima6: "cartoon-PChard.png",
                
                
                
			}
		];
        
		$scope.model = $scope.Journeys[0];

	}])



