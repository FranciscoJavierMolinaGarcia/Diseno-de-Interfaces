/*******************************************/
/*             JOURNEY.JS                  */
/*     Datos para USER JOURNEY MAP         */   
/*          [DIU] UX Toolkit v1.0 2019     */                        
/*          ver 1.1 26/Feb/2026            */
/*******************************************/

angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) { 
		$scope.Grupo_ID ="Francisco Javier Molina García";
        $scope.Curso ="2026/27";
        $scope.Github_ID ="https://github.com/FranciscoJavierMolinaGarcia/Diseno-de-Interfaces";
        
		$scope.JourneyIndex = 0;
        
        $scope.Journeys = [
			{		
                /*************************************/
                /**** PRIMER USER JOURNEY MAP  *******/
                /**** Carlos Mendoza (Usuario) *******/
                /*************************************/
                
				Id: 0,
                Name: "Carlos Mendoza",
                Photo: "man.png",

                /*** PASO #1: INSPIRACIÓN ***/
                goal1: "Quiere añadir nuevas armas, misiones y mejoras visuales a su RPG favorito antes de empezar una partida el fin de semana",
                touch1: "Ordenador (Foros y Discord de la comunidad)",
                feel1: "4",
                con1: "Le cuesta encontrar recomendaciones de mods que cuenten con instrucciones y guías claras en español",
                ima1: "cartoon-planning.png",

                /*** PASO #2: DECISIÓN ***/
                goal2: "Busca el mod en portales internacionales tradicionales para descargarlo y ver cómo se instala",
                touch2: "Ordenador (Navegador web en portales clásicos)",
                feel2: "2",
                con2: "Encuentra páginas saturadas de anuncios, botones de descarga confusos y explicaciones incompletas solo en inglés",
                ima2: "cartoon-PCangry.png",

                /*** PASO #3: ACTÚA ***/
                goal3: "Entra en nuestra plataforma web tras verla recomendada y filtra por su juego e idioma español",
                touch3: "Ordenador (Buscador y filtros de nuestra web)",
                feel3: "4",
                con3: "Quiere asegurarse de que el mod es compatible con la versión exacta de su juego y revisar qué dependencias necesita",
                ima3: "cartoon-PCtyping.png",

                /*** PASO #4: OBSERVA ***/
                goal4: "Consulta la pestaña obligatoria de 'Guía de instalación' y descarga el archivo directamente sin intermediarios",
                touch4: "Ordenador (Ficha del mod - Pestaña Instalación y Descarga)",
                feel4: "5",
                con4: "Debe seguir los pasos de carpetas en el orden indicado para no corromper su partida guardada",
                ima4: "cartoon-going.png",

                /*** PASO #5: ANALIZA ***/
                goal5: "Ya dentro del juego, consulta la 'Guía de ítems' en la web para saber dónde conseguir las nuevas armas sin tragarse spoilers",
                touch5: "Móvil (Ficha del mod - Pestaña Guía de ítems)",
                feel5: "4",
                con5: "Si el mod añade muchos objetos, necesita localizar rápido el ítem concreto que busca dentro de la lista",
                ima5: "cartoon-phone.png",

                /*** PASO #6: CONCLUSIÓN ***/
                goal6: "Consigue instalar el mod a la primera, obtiene los objetos nuevos en su partida y deja una valoración positiva al creador",
                touch6: "Ordenador (Sección de comentarios y valoraciones)",
                feel6: "5",
                con6: "Espera que el creador mantenga actualizadas las guías cuando salga un nuevo parche del juego",
                ima6: "cartoon-resting.png",
			},
			{	
                /*************************************/
                /**** SEGUNDO USER JOURNEY MAP *******/
                /**** Elena Navarro (Creadora) *******/
                /*************************************/
                
				Id: 1,
                Name: "Elena Navarro",
                Photo: "woman.png",

                /*** PASO #1: INSPIRACIÓN ***/
                goal1: "Termina de crear y probar un mod de nuevas armaduras y misiones y quiere publicarlo para la comunidad",
                touch1: "Ordenador (Carpeta local de desarrollo)",
                feel1: "5",
                con1: "Sabe que si solo sube el archivo comprimido con un texto suelto recibirá decenas de mensajes por fallos de instalación",
                ima1: "cartoon-teamthinking.png",

                /*** PASO #2: DECISIÓN ***/
                goal2: "Decide publicar su mod en nuestra plataforma para aprovechar la estructura separada de guías en español e inglés",
                touch2: "Ordenador (Formulario de subida de mod)",
                feel2: "4",
                con2: "Tiene que preparar el archivo, las capturas y redactar tanto la guía de instalación como la de ítems",
                ima2: "cartoon-PCtyping.png",

                /*** PASO #3: ACTÚA ***/
                goal3: "Rellena los apartados estructurados de instalación paso a paso y enumera los ítems añadidos con su método de obtención",
                touch3: "Ordenador (Editor de guías de instalación e ítems)",
                feel3: "3",
                con3: "Redactar la lista de ítems y dejarla disponible en español e inglés requiere dedicación, aunque evita maquetarlo todo en un único cuadro de texto",
                ima3: "cartoon-PChard.png",

                /*** PASO #4: OBSERVA ***/
                goal4: "Publica el mod y comparte el enlace directo en sus redes sociales y servidores de Discord hispanohablantes",
                touch4: "Móvil y Ordenador (Página pública del mod)",
                feel4: "5",
                con4: "Está pendiente de los primeros comentarios por si algún jugador detecta algún problema de compatibilidad",
                ima4: "cartoon-phone-sitting.png",

                /*** PASO #5: ANALIZA ***/
                goal5: "Un usuario pregunta cómo fabricar una de las armaduras y Elena detecta que faltaba especificar un material en la guía",
                touch5: "Ordenador (Panel de comentarios y edición de guía)",
                feel5: "3",
                con5: "Necesita poder editar rápidamente ese punto concreto de la guía de ítems sin tener que volver a subir el archivo del mod",
                ima5: "cartoon-phoningangry.png",

                /*** PASO #6: CONCLUSIÓN ***/
                goal6: "Actualiza la guía al momento y comprueba que las descargas suben con valoraciones positivas y sin dudas repetidas",
                touch6: "Ordenador (Estadísticas y comentarios del mod)",
                feel6: "5",
                con6: "Quiere seguir ampliando su mod sabiendo que los jugadores entienden cómo instalarlo y conseguir todo su contenido",
                ima6: "cartoon-resting.png",
			}
		];
        
		$scope.model = $scope.Journeys[0];

	}])