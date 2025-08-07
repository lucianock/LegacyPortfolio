window.onload = function () {
    document.querySelector('.terminal').addEventListener('click', showSelectOfCommands);
}

function exitTerminal() {
    document.getElementById("terminal").classList.remove('blureado');
    document.getElementById("x").style.display = "none";
}

function commandStats(comm) {
    let request = new XMLHttpRequest();
    request.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
        }
    };
    request.open("POST", "commandstats.php", true);
    request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    request.send("command=" + comm);
}

function showSelectOfCommands() {
    document.getElementById("terminal").classList.add('blureado');
    let x = document.getElementById("x");
    x.style.display = "block";
    x.style.zIndex = 3;
    x.focus();
}

function executeFromSelect(commandSelected) {
    let x = document.getElementById("x");
    x.style.display = "none";

    let ele = document.getElementsByName("command");
    for (let i = 0; i < ele.length; i++) {
        ele[i].checked = false;
    }

    document.getElementById("terminal").classList.remove('blureado');
    setTimeout(() => {
        document.getElementById("currentCommand").innerHTML = commandSelected;
    }, 800);
    setTimeout(() => {
        command(commandSelected)
    }, 1000);
}

function keypressing(event) {
    let x = event.key;
    let c = document.getElementById('currentCommand');

    if (x.length == 1) {
        c.innerHTML += x;
    }

    else if (x == 'Backspace' && c.innerHTML.length > 0) {
        c.innerHTML = c.innerHTML.slice(0, -1);
    }

    else if (x == 'Enter') {
        let commandEntered = c.innerHTML;
        command(commandEntered);
    }
}

function command(c) {
    let currentCommandElement = document.querySelector('#currentCommand');
    if (currentCommandElement) {
        currentCommandElement.parentElement.remove();
    }

    commandStats(c);

    let last_command = document.querySelectorAll('.commandLine');
    last_command = last_command[last_command.length - 1];
    last_command.removeChild(last_command.lastChild);

    let commandSpan = document.createElement('span');
    commandSpan.innerHTML = c;
    last_command.appendChild(commandSpan);

    let newCommand = document.createElement('p');
    newCommand.className = 'commandLine';
    newCommand.innerHTML = '<span class="prompt">visitante@lucianock:~</span> <span class="command"><span id="currentCommand"></span><span class="cursor">_</span></span>';

    let term = document.querySelector('.terminal');
    let responseParagraph = document.createElement('p');
    responseParagraph.className = 'response';
    responseParagraph.innerHTML = commandResponse(c);

    term.appendChild(responseParagraph);
    term.appendChild(newCommand);
    term.scrollTop = term.scrollHeight;
}

function commandResponse(c) {
    let cm = c.toLowerCase();
    let text;
    switch (cm) {
        case 'ayuda':
        case 'help':
        case 'h':
            text = help();
            break;
        case 'c':
        case 'cv':
            text = cv();
            break;
        case 'p':
        case 'pdf':
        case 'printable':
            text = printable();
            break;
        case 'g':
        case 'github':
            text = git();
            break;
        case 'pr':
        case 'projects':
            text = project();
            break;
        case 'o':
        case 'contact':
        case 'contacto':
            text = contact();
            break;
        case 'q':
        case 'quotes':
        case 'frases':
            text = quotes();
            break;
        default:
            text = "<strong>--- Unknown command: '" + c + "' ---</strong><br>";
            text += help();
            break;
    }
    return text;
}


/**************************************
 * Specific command-related functions *
 **************************************/
function help() {
    let text = "<span class='highlight'>cv</span> o ";
    text += "<span class='highlight'>c</span> - ";
    text += 'Mostrar mi CV<br>';

    text += "<span class='highlight'>pdf</span> o ";
    text += "<span class='highlight'>p</span> - ";
    text += 'Descargar un CV <del>aburrido</del> formal en pdf.<br>';

    text += "<span class='highlight'>projects</span> or ";
    text += "<span class='highlight'>pr</span> - ";
    text += 'Muestra una lista de mis proyectos.<br>';

    text += "<span class='highlight'>github</span> o ";
    text += "<span class='highlight'>g</span> - ";
    text += 'Mostrar un enlace a mi cuenta de GitHub.<br>';

    text += "<span class='highlight'>contacto</span> u ";
    text += "<span class='highlight'>o</span> - ";
    text += "Mostrar mi mail y mis perfiles de redes sociales</br>";

    text += "<span class='highlight'>frases</span> o ";
    text += "<span class='highlight'>f</span> - ";
    text += "Mostrar la frase del día</br>";

    text += "<span class='highlight'>ayuda</span> o ";
    text += "<span class='highlight'>a</span> - ";
    text += "Mostrar este mensaje de ayuda</br>";

    return text;
}

/* function teaching() {
    let text = "I've been <strong class='hl'>teaching future IT ";
    text += "professionals</strong> for the last 10 years. If you'd like to ";
    text += " take a look at some of the material I created for my ";
    text += "students, you can follow these links (in Spanish): <br>"
    text += "- <a href='/gs2' target='_blank' onclick='event.stopPropagation();'>Gestión de Software II (Introduction to OOP with Python)</a><br>";
    text += "- <a href='/prog1' target='_blank' onclick='event.stopPropagation();'>Programación I (Introduction to OOP with PHP)</a><br>";
    text += "- <a href='/is2' target='_blank' onclick='event.stopPropagation();'>Ingeniería de Software II</a><br>";
    text += "- <a href='/bd' target='_blank' onclick='event.stopPropagation();'>Bases de Datos (Relational Databases)</a><br>";
    text += "- <a href='/bd2' target='_blank' onclick='event.stopPropagation();'>Bases de Datos 2</a><br>";
    return text;
} */

function git() {
    let text = "Ver <a href='https://github.com/lucianock/' ";
    text += "target='_blank' onclick='event.stopPropagation();'>mis repositorios en Github</a>";
    return text;
}

function project() {
    let text = "<strong>Proyecto Breeze:</strong> Una aplicación web desarrollada con Laravel y Vite para gestionar marcas y productos de manera eficiente. Cuenta con un sistema de autenticación completo que permite a los usuarios registrarse, iniciar sesión y administrar sus datos de forma segura. El proyecto sigue buenas prácticas de desarrollo y una arquitectura limpia y escalable.<br>";
    text += "<a href='https://lucianock.com/breeze' target='_blank' onclick='event.stopPropagation();'>¡Échale un vistazo aquí!</a>";
    return text;
}

function printable() {
    /* let text = "My CV should start downloading now. "; //Comento que por el momento no estoy buscando trabajo
    text += '(It works on my machine ¯\\_(ツ)_/¯ )<br>'; */
    /* window.open('cv_LucianoCamposKriegl.pdf', '_blank'); */
    let text = "Como actualmente no estoy buscando trabajo, mi CV no está ";
    text += "públicamente disponible.<br>Si necesitás más información, podés";
    text += "<a onclick='event.stopPropagation(); command(\"contact\")' style='cursor: pointer;'> contactarme</a>.";
    return text;
}

function cv() {
    let text = "Hola! Soy <strong class='hl'>Luciano</strong>, un ";
    text += "<strong class='hl'>desarrollador de software</strong> de Rosario, Argentina.<br>";
    text += "Trabajo como <strong class='hl'>desarrollador Full-Stack</strong>, especializado en ";
    text += "<strong class='hl'>PHP</strong>, <strong class='hl'>JavaScript</strong> y <strong class='hl'>MySQL</strong>. ";
    text += "<br>Actualmente, estoy profundizando mis conocimientos en <strong class='hl'>Laravel</strong>, ";
    text += "y me apasiona el <strong class='hl'>desarrollo Backend</strong> ";
    text += "y la <strong class='hl'>ciberseguridad</strong>.<br>";
    text += "Soy hablante nativo de <strong class='hl'>español</strong> y continúo mejorando mis ";
    text += "habilidades en <strong class='hl'>inglés</strong>. <br>";
    text += "Siéntete libre de explorar mis proyectos en ";
    text += "<strong class='hl'><a href='https://github.com/lucianock' target='_blank'>GitHub</a></strong>.<br>";
    return text;
}

function contact() {
    let text = "<span class='hl'>¡Contáctame!</span><br>";

    text += "- Consulta ";
    text += "<a href='https://linkedin.com/in/lucianock/' target='_blank'";
    text += " onclick='event.stopPropagation();'>mi perfil de LinkedIn.</a><br>";

    text += "- Consulta ";
    text += "<a href='https://github.com/lucianock' target='_blank' onclick='event.stopPropagation();'>";
    text += "mi perfil de GitHub.</a><br>";

    text += "- Envíame un correo a ";
    text += "<a href='mailto:lucianocampos.k@gmail.com' onclick='event.stopPropagation();'>";
    text += "lucianocampos.k@gmail.com</a><br>";

    return text;
}

function quotes() {
    let quotes = [
        /* Frases normales */
        '"La mejor forma de empezar es dejar de hablar y ponerse a hacer." – Walt Disney',
        '"El pesimista ve dificultad en cada oportunidad. El optimista ve oportunidad en cada dificultad." – Winston Churchill',
        '"Si trabajas en algo que realmente te importa, no necesitas que te empujen. La visión te impulsa." – Steve Jobs',
        '"Las personas lo suficientemente locas como para creer que pueden cambiar el mundo son las que lo logran." – Rob Siltanen',
        '"Saber no es suficiente; debemos aplicar. Desear no es suficiente; debemos actuar." – Johann Wolfgang Von Goethe',
        '"Tanto si crees que puedes como si crees que no puedes, tienes razón." – Henry Ford',
        '"La creatividad es inteligencia divirtiéndose." – Albert Einstein',
        '"Nunca eres demasiado viejo para fijarte una nueva meta o soñar un nuevo sueño." – C.S. Lewis',
        '"Creo que las metas no deberían ser fáciles; deberían obligarte a trabajar, incluso si son incómodas en el momento." – Michael Phelps',
        '"Los logros de hoy fueron las imposibilidades de ayer." – Robert H. Schuller',
        '"La única forma de hacer un gran trabajo es amar lo que haces. Si aún no lo has encontrado, sigue buscando. No te conformes." – Steve Jobs',
        '"No tienes que ser genial para empezar, pero tienes que empezar para ser genial." – Zig Ziglar',
        '"No puedo cambiar la dirección del viento, pero puedo ajustar mis velas para siempre llegar a mi destino." – Jimmy Dean',
        '"La vida es como andar en bicicleta. Para mantener el equilibrio, debes seguir avanzando." – Albert Einstein',
        '"Si no puedo hacer grandes cosas, puedo hacer pequeñas cosas de una manera grandiosa." – Martin Luther King Jr.',
        '"Mantén siempre tu rostro hacia el sol y las sombras caerán detrás de ti." – Walt Whitman',
        '"Una persona con una nueva idea es un loco, hasta que la idea tiene éxito." – Mark Twain',
        '"La verdadera pregunta no es si puedes, sino hasta dónde estás dispuesto a llegar." – Desconocido',
        '"No esperes a que las oportunidades golpeen, derriba la puerta y créalas tú mismo." – Desconocido',
        '"El éxito no se trata de ser perfecto; se trata de ser implacable." – Desconocido',
        '"Las mejores ideas comienzan con un pensamiento salvaje y mucho café." – Desconocido',
        '"El mundo pertenece a quienes se atreven a cuestionarlo todo." – Desconocido',
        '"A veces solo necesitas saltar del precipicio y construir tus alas en el camino." – Desconocido',
        '"Lo único que te detiene es la historia que te cuentas a ti mismo." – Desconocido',
        '"No tengas miedo de estar un poco loco; es la única manera de innovar." – Desconocido',
        '"Todo es imposible hasta que alguien demuestra que se puede hacer." – Desconocido',
        '"No solo persigas tus sueños, persíguelos y haz que trabajen para ti." – Desconocido',
        '"Si tus sueños no te asustan, lo estás haciendo mal." – Desconocido',
        '"La vida es demasiado corta para los "y si". Hazlo o quédate estancado." – Desconocido',
        '"El futuro pertenece a quienes rompen las reglas y las reescriben." – Desconocido',
        /* Frases del lol*/
        "El fracaso solo es otro paso hacia la perfección. – Katarina",
        "Nunca retrocedas, nunca te rindas. – Garen",
        "Sin sacrificio, no hay victoria. – Aatrox",
        "La fuerza viene de no rendirse jamás. – Irelia",
        "Una espada en las sombras puede ser más poderosa que mil al sol. – Talon",
        "Aprende de cada derrota y serás invencible. – Riven",
        "El corazón es el músculo más fuerte. – Braum",
        "El miedo es el primer enemigo que debes vencer. – Shen",
        "La libertad no se otorga, se toma. – Sylas",
        "Cree en ti mismo y el mundo creerá contigo. – Rakan",
        "La paciencia es una virtud, pero también un arma. – Kennen",
        "No hay oscuridad que no pueda ser vencida por la luz. – Leona",
        "Cada paso que doy es hacia un nuevo amanecer. – Diana",
        "Tu mayor oponente eres tú mismo. – Lee Sin",
        "Ningún camino es fácil, pero todos pueden recorrerse. – Yasuo",
        "La verdadera fuerza está en proteger a los que amas. – Thresh",
        "No importa cuántas veces caigas, solo importa cuántas te levantas. – Riven",
        "El cambio no llega solo, hay que buscarlo. – Ekko",
        "Los que nunca arriesgan, nunca ganan. – Twisted Fate",
        "El valor se forja en las batallas que decides enfrentar. – Jarvan IV"
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
}
