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
        currentCommandElement.parentElement.remove(); // Elimina todo el bloque que contiene #currentCommand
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
    newCommand.innerHTML = '<span class="prompt">visitor@lucianock:~</span> <span class="command"><span id="currentCommand"></span><span class="cursor">_</span></span>';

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
        case 'help':
        case 'h':
            text = help();
            break;
        case 'c':
        case 'cv':
            text = cv();
            break;
        case 'p':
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
            text = contact();
            break;
        case 'r':
        case 'quotes':
            text = quotes();
            break;
        /* case 'clear':
            text = clear(); */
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
    let text = "<span class='highlight'>cv</span> or ";
    text += "<span class='highlight'>c</span> - ";
    text += 'Shows my CV (resume)<br>';

    text += "<span class='highlight'>printable</span> or ";
    text += "<span class='highlight'>p</span> - ";
    text += 'Download a <del>boring</del> formal pdf resume.<br>';

    text += "<span class='highlight'>projects</span> or ";
    text += "<span class='highlight'>pr</span> - ";
    text += 'Displays a list of my projects.<br>';

    text += "<span class='highlight'>github</span> or ";
    text += "<span class='highlight'>g</span> - ";
    text += 'Shows a link to my GitHub account.<br>';

    text += "<span class='highlight'>contact</span> or ";
    text += "<span class='highlight'>o</span> - ";
    text += "Shows my email and social media profile links</br>";

    text += "<span class='highlight'>quotes</span> or ";
    text += "<span class='highlight'>q</span> - ";
    text += "Shows a randomly-picked inspiring quote</br>";

    text += "<span class='highlight'>help</span> or ";
    text += "<span class='highlight'>h</span> - ";
    text += "Prints this help</br>";

    return text;
}

function teaching() {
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
}

function git() {
    let text = "See <a href='https://github.com/lucianock/' ";
    text += "target='_blank' onclick='event.stopPropagation();'>my Github repositories</a>!";
    return text;
}


function project() {
    let text = "<strong>Breeze Project:</strong> A web application built with Laravel and Vite, designed to manage brands and products efficiently. It features a complete authentication system, allowing users to register, log in, and manage their data securely. The project follows best development practices and a clean, scalable architecture.<br>";
    text += "<a href='https://lucianock.com/breeze' target='_blank' onclick='event.stopPropagation();'>Check it out here!</a><br><br>";

    //text += "<strong>Proyecto Breeze:</strong> Una aplicación web desarrollada con Laravel y Vite para gestionar marcas y productos de manera eficiente. Cuenta con un sistema de autenticación completo que permite a los usuarios registrarse, iniciar sesión y administrar sus datos de forma segura. El proyecto sigue buenas prácticas de desarrollo y una arquitectura limpia y escalable.<br>";
    //text += "<a href='https://lucianock.com/breeze' target='_blank' onclick='event.stopPropagation();'>¡Échale un vistazo aquí!</a>";
    return text;
}


function printable() {
    /* let text = "My CV should start downloading now. "; //Comento que por el momento no estoy buscando trabajo
    text += '(It works on my machine ¯\\_(ツ)_/¯ )<br>'; */
    /* window.open('cv_LucianoCamposKriegl.pdf', '_blank'); */
    let text = "Since I'm not currently looking for a job, my CV is not ";
    text += "available. If you need info, you can  ";
    text += "<a onclick='event.stopPropagation(); command(\"contact\")' style='cursor: pointer;'>contact ";
    text += "me</a>.";
    return text;
}

function cv() {
    let text = "Hello! I'm <strong class='hl'>Luciano</strong>, a ";
    text += "<strong class='hl'>software developer</strong> from Rosario, Argentina.<br>";
    text += "I work as a <strong class='hl'>Full-Stack developer</strong> specialising in ";
    text += "<strong class='hl'>PHP</strong>, <strong class='hl'>JavaScript</strong>, and <strong class='hl'>MySQL</strong>. ";
    text += "<br>At the moment, I am deepening my knowledge of <strong class='hl'>Laravel</strong>, ";
    text += "and I'm passionate about <strong class='hl'>Backend development</strong>, ";
    text += "and <strong class='hl'>Cybersecurity</strong>.<br>";
    text += "I am a native <strong class='hl'>Spanish</strong> speaker and continue to enhance my ";
    text += "<strong class='hl'>English</strong> skills. <br>";
    text += "Feel free to explore my projects on ";
    text += "<strong class='hl'><a href='https://github.com/lucianock' target='_blank'>GitHub</a></strong>.<br>";
    return text;
}

function contact() {
    let text = "<span class='hl'>Contact me!</span><br>";

    text += "- Check ";
    text += "<a href='https://linkedin.com/in/lucianock/' target='_blank'";
    text += " onclick='event.stopPropagation();'>my LinkedIn profile.</a><br>";

    text += "- Check ";
    text += "<a href='https://github.com/lucianock' target='_blank' onclick='event.stopPropagation();'>";
    text += "my GitHub profile.</a><br>";

    text += "- Email me at ";
    text += "<a href='mailto:lucianocampos.k@gmail.com' onclick='event.stopPropagation();'>";
    text += "lucianocampos.k@gmail.com</a><br>";

    return text;
}

/* function blog() {
    let text = '<span class="hl">My blog</span><br>';
    text += "<a href='blog' onclick='event.stopPropagation();'>Let's see what you've written...</a>";
    return text;
} */

function quotes() {
    let quotes = [
        /* Frases normales */
        '"The best way to get started is to quit talking and begin doing." – Walt Disney',
        '"The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty." – Winston Churchill',
        '"If you are working on something that you really care about, you don\'t have to be pushed. The vision pulls you." – Steve Jobs',
        '"People who are crazy enough to think they can change the world, are the ones who do." – Rob Siltanen',
        '"Knowing is not enough; we must apply. Wishing is not enough; we must do." – Johann Wolfgang Von Goethe',
        '"Whether you think you can or think you can\'t, you\'re right." – Henry Ford',
        '"Creativity is intelligence having fun." – Albert Einstein',
        '"You are never too old to set another goal or to dream a new dream." – C.S. Lewis',
        '"I think goals should never be easy, they should force you to work, even if they are uncomfortable at the time." – Michael Phelps',
        '"Today\'s accomplishments were yesterday\'s impossibilities." – Robert H. Schuller',
        '"The only way to do great work is to love what you do. If you haven\'t found it yet, keep looking. Don\'t settle." – Steve Jobs',
        '"You don\'t have to be great to start, but you have to start to be great." – Zig Ziglar',
        '"I can\'t change the direction of the wind, but I can adjust my sails to always reach my destination." - Jimmy Dean',
        '"Life is like riding a bicycle. To keep your balance, you must keep moving." - Albert Einstein',
        '"If I cannot do great things, I can do small things in a great way."  - Martin Luther King Jr.',
        '"Keep your face always toward the sunshine, and shadows will fall behind you." - Walt Whitman',
        '"A person with a new idea is a crank, until the idea succeeds." - Mark Twain',
        '"The real question isn’t if you can, it’s how far you’re willing to go." – Unknown',
        '"Don’t wait for opportunities to knock—kick the door down and create your own." – Unknown',
        '"Success isn’t about being perfect; it’s about being relentless." – Unknown',
        '"The greatest ideas start with a wild thought and a lot of caffeine." – Unknown',
        '"The world belongs to those who dare to question everything." – Unknown',
        '"Sometimes you just need to jump off the cliff and build your wings on the way down." – Unknown',
        '"The only thing stopping you is the story you tell yourself." – Unknown',
        '"Don’t be afraid of being a little crazy; it’s the only way to innovate." – Unknown',
        '"Everything is impossible until someone proves it can be done." – Unknown',
        '"Don’t just chase your dreams—hunt them down and make them work for you." – Unknown',
        '"If your dreams don’t scare you, you’re doing it wrong." – Unknown',
        '"Life’s too short for ‘what ifs.’ Go for it or stay stuck." – Unknown',
        '"The future belongs to those who break the rules and rewrite them." – Unknown',
        /* Frases del lol */
        "Failure is just another step toward perfection. – Katarina",
        "Never retreat, never surrender. – Garen",
        "Without sacrifice, there is no victory. – Aatrox",
        "Strength comes from never giving up. – Irelia",
        "A blade in the shadows can be more powerful than a thousand in the sun. – Talon",
        "Learn from every defeat and you'll be invincible. – Riven",
        "The heart is the strongest muscle. – Braum",
        "Fear is the first enemy you must overcome. – Shen",
        "Freedom is not given, it is taken. – Sylas",
        "Believe in yourself, and the world will believe with you. – Rakan",
        "Patience is a virtue, but also a weapon. – Kennen",
        "There is no darkness that cannot be overcome by light. – Leona",
        "Every step I take is toward a new dawn. – Diana",
        "Your greatest opponent is yourself. – Lee Sin",
        "No path is easy, but all can be walked. – Yasuo",
        "True strength lies in protecting those you love. – Thresh",
        "It doesn't matter how many times you fall, only how many times you get up. – Riven",
        "Change does not come alone; you have to seek it. – Ekko",
        "Those who never take risks, never win. – Twisted Fate",
        "Courage is forged in the battles you choose to face. – Jarvan IV"
    ];

    return quotes[Math.floor(Math.random() * quotes.length)];
}