/*******************************************/
/*             PERSONA.JS                  */
/*     Datos para PERSONA TEMPLATE         */   
/*          [DIU] UX Toolkit v1.0 2019     */                        
/*          ver 1.2 26/Feb/2022            */
/*******************************************/
    
/****  README:       */
/****  Modifica los datos para las Personas      */
/****  v.1.1 Incluye nombre de tu grupo de prácticas (Grupo.ID), curso académico y enlace a github ***/
/****  Las imagenes para  'Photo'  están en carpeta ./photos **/
/****  Si se usan nuevas imágenes se deben añadir a esa carpeta **/
/****  Los valores de rating están entre 1..5 **/
/****  recursos de imágenes:  https://www.vectorstock.com/royalty-free-vectors/vectors-by_zdeneksasek ***/



angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) { 
        $scope.Grupo_ID ="Francisco Javier Molina García";
        $scope.Curso ="DAW 2026/27";
        $scope.Github_ID ="https://github.com/FranciscoJavierMolinaGarcia/Diseno-de-Interfaces";
        
		$scope.PersonaIndex = 0;
		$scope.Personas = [
			{		
                /*************************************/
                /**** PRIMERA PERSONA (USUARIO) ******/
                /*************************************/
				Id: 0,
				Name: "Carlos Mendoza",
				Photo: "man.png",
				Quote: "Me encanta meter mods a mis RPG, pero pierdo horas traduciendo instrucciones y buscando qué añade cada uno.",
				Age: 24,
				Occupation: "Estudiante de FP y jugador habitual de PC",
				Family: "Vive con sus padres",
				Location: "Sevilla, España",
				Character: "Paciente, curioso y detallista",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs  Extrov/activo ", Value: 2 },
					{ Name: "Realista/práctico  Vs    Intuición/imaginativo", Value: 2 },
					{ Name: "Racional/analitico  Vs   Emocional/impulsivo", Value: 2 },
					{ Name: "Flemático/apático  Vs   Colérico/visceral", Value: 2 }
				], 
				Goals: [
					"Encontrar mods compatibles con su versión del juego con instrucciones claras en español.",
					"Consultar rápidamente qué ítems añade un mod y cómo conseguirlos dentro del juego sin tragarse spoilers innecesarios.",
					"Compartir dudas y soluciones con otros jugadores hispanohablantes."
				],
				Frustrations: [
					"Descargas llenas de pasos confusos en inglés que acaban rompiendo su partida guardada.",
					"Mods que añaden armas o armaduras nuevas pero no explican dónde se fabrican o encuentran.",
					"Webs sobrecargadas de anuncios y menús poco claros."
				],
				Bio: "Carlos juega en PC desde hace años, sobre todo a RPG y juegos de mundo abierto. Suele buscar modificaciones visuales y de contenido nuevo, pero su nivel de inglés es básico. Muchas veces abandona la instalación de un mod porque el autor solo dejó tres líneas en inglés o porque los comentarios están desordenados.",
				Tech: [
					{ Name: "TIC/Internet", Value: 4 },
					{ Name: "Movil", Value: 4 },
					{ Name: "RRSS", Value: 4 },
					{ Name: "Software", Value: 3 }
				], 
                Contextos: "Busca mods desde su ordenador de sobremesa por las tardes o fines de semana antes de empezar una nueva partida.",  
				PreferredChannels: [
					{ Name: "Publicidad Tradicional", Value: 1 },
					{ Name: "Online & Social Media", Value: 4 },
					{ Name: "Recomendaciones & sugerencias", Value: 5 },
					{ Name: "Persona confianza (amigos, boca a boca)", Value: 4 }
				]
			},
			{	
                /*************************************/
                /**** SEGUNDA PERSONA (CREADOR) ******/
                /*************************************/
				Id: 1,
				Name: "Elena Navarro",
				Photo: "woman.png",
				Quote: "Si dedico semanas a crear un mod, quiero un sitio ordenado donde explicar bien cómo instalarlo y qué incluye.",
				Age: 29,
				Occupation: "Diseñadora gráfica y creadora de mods amateur",
				Family: "Vive en pareja",
				Location: "Madrid, España",
				Character: "Organizada, metódica y colaborativa",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs  Extrov/activo ", Value: 3 },
					{ Name: "Realista/práctico  Vs    Intuición/imaginativo", Value: 4 },
					{ Name: "Racional/analitico  Vs   Emocional/impulsivo", Value: 2 },
					{ Name: "Flemático/apático  Vs   Colérico/visceral", Value: 1 }
				], 
				Goals: [
					"Publicar sus mods en español e inglés con una estructura clara que reduzca preguntas repetidas en los comentarios.",
					"Documentar paso a paso la instalación y listar los ítems añadidos con su método de obtención.",
					"Recibir feedback útil de una comunidad activa para corregir fallos."
				],
				Frustrations: [
					"Recibir decenas de comentarios reportando 'errores' que en realidad son fallos por no leer la instalación.",
					"Tener que usar un único cuadro de texto gigante para mezclarlo todo (descripción, instalación, cambios y créditos).",
					"Que el público hispanohablante tenga poca visibilidad en portales internacionales."
				],
				Bio: "Elena crea paquetes de texturas y nuevos objetos para videojuegos de rol. Le gusta cuidar tanto el acabado de sus mods como la presentación. Está cansada de que los usuarios no lean las instrucciones porque en otras webs quedan enterradas al final de páginas interminables.",
				Tech: [
					{ Name: "TIC/Internet", Value: 5 },
					{ Name: "Mobile", Value: 4 },
					{ Name: "RRSS", Value: 4 },
					{ Name: "Software", Value: 5 }
				], 
                Contextos: "Sube actualizaciones de sus proyectos desde su PC tras probarlas y revisa los comentarios de los usuarios varios días a la semana.",
				PreferredChannels: [
					{ Name: "Publicidad Tradicional (Ads)", Value: 1 },
					{ Name: "Online & Social Media", Value: 5 },
					{ Name: "Recomendaciones & sugerencias", Value: 4 },
					{ Name: "Persona confianza (amigos, boca a boca)", Value: 3 }
				]
			}
		];
		$scope.model = $scope.Personas[0];

	}])