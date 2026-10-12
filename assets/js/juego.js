const NJUEGOS = 5;
const NBOSSESPJUEGO = 3;
const VIDAS = 3;

const btnConfigJuego = () => {
    const btnJuego = document.querySelector('#genera_juego')
    const divCaratula = document.querySelector('#juego-caratula')

    btnJuego.addEventListener('click', () => {
        juegoSeleccionado = getElemento(juegosDeck)

        reiniciarVidas()

        const oldJuego = divCaratula.querySelector('img')
        if (oldJuego != null)
            divCaratula.removeChild(oldJuego)

        const bossesDiv = document.querySelector('#boss-cartas')
        while (bossesDiv.firstChild) {
            bossesDiv.removeChild(bossesDiv.firstChild)
        }

        bossesDeck = getBossesDeck()

        const imgJuego = document.createElement('img')
        imgJuego.src = `assets/juegos/${juegoSeleccionado}.webp`
        imgJuego.classList.add('img-fluid')
        divCaratula.append(imgJuego)

        crearHuecos()
    })
}

const btnConfigBoss = () => {
    const btnBoss = document.querySelector('#genera_boss')
    const divBosses = document.querySelector('#boss-cartas')

    btnBoss.addEventListener('click', () => {
        if (!juegoSeleccionado) return

        const boss = getElemento(bossesDeck)

        const divBoss = document.createElement('div')
        divBoss.classList.add('carta-boss')

        const imgBoss = document.createElement('img')
        imgBoss.src = `assets/jefes/${boss}.webp`
        imgBoss.classList.add('img-fluid')
        imgBoss.draggable = false   // que arrastre la carta, no la imagen

        divBoss.append(imgBoss)
        divBoss.draggable = true
        divBoss.addEventListener('dragstart', empiezaArrastre)
        divBoss.addEventListener('dragend', terminaArrastre)
        divBosses.appendChild(divBoss)
    })
}

let cartaArrastrada = null

const empiezaArrastre = (e) => {
    const carta = e.currentTarget

    // partida terminada o carta ya resuelta: no se puede arrastrar
    if (partidaTerminada() || carta.classList.contains('ok') || carta.classList.contains('fail')) {
        e.preventDefault()
        return
    }

    cartaArrastrada = carta
    e.dataTransfer.effectAllowed = 'move'
    carta.classList.add('arrastrando')
}

const terminaArrastre = (e) => {
    e.currentTarget.classList.remove('arrastrando')
    cartaArrastrada = null
}

const puedeSoltar = (hueco) =>
    cartaArrastrada !== null &&
    !partidaTerminada() &&
    juegoSeleccionado &&
    !hueco.hasChildNodes()          // hueco libre

const crearHuecos = () => {
    const contHuecos = document.querySelector('#huecos')
    contHuecos.replaceChildren()

    for (let i = 0; i < NBOSSESPJUEGO; i++) {
        const hueco = document.createElement('div')
        hueco.classList.add('hueco')

        // sin preventDefault en dragover, el navegador no dispara drop
        hueco.addEventListener('dragover', (e) => {
            if (!puedeSoltar(hueco)) return
            e.preventDefault()
            hueco.classList.add('zona-drop')
        })

        hueco.addEventListener('dragleave', () => {
            hueco.classList.remove('zona-drop')
        })

        hueco.addEventListener('drop', (e) => {
            e.preventDefault()
            hueco.classList.remove('zona-drop')
            if (!puedeSoltar(hueco)) return
            evaluaBoss(cartaArrastrada, hueco)
        })

        contHuecos.appendChild(hueco)
    }
}

const evaluaBoss = (carta, hueco) => {
    if (carta.classList.contains('ok') || carta.classList.contains('fail'))
        return

    const img = carta.querySelector('img')
    const nombreBoss = img.src.split('/').pop().split('.')[0]   // "01J01"

    if (esBossDelJuego(nombreBoss, juegoSeleccionado)) {
        carta.classList.add('ok')
        hueco.appendChild(carta)          // se queda colocada en el hueco
        if (haGanado()) bloquearCartas()  // 3 aciertos: se apagan las demás
    } else {
        carta.classList.add('fail')       // se queda en la zona de bosses, marcada en rojo
        bajarVidas()
    }
    carta.draggable = false               // ya resuelta, no se vuelve a arrastrar
}

const getJuegosDeck = () => {
    let juegosDeck = []
    for (let i = 1; i <= NJUEGOS; i++) {
        juegosDeck.push("J0" + i)
    }
    return _.shuffle(juegosDeck)
}

const getBossesDeck = () => {
    let bossesDeck = []
    for (let i = 1; i <= NJUEGOS; i++) {
        for (let j = 1; j <= NBOSSESPJUEGO; j++) {
            bossesDeck.push(
                String(j).padStart(2, "0") + "J" + String(i).padStart(2, "0")
            )
        }
    }
    return _.shuffle(bossesDeck)
}

const getElemento = (deck) => {
    if (deck.length === 0)
        throw 'No hay más tarjetas'
    return deck.pop()
}

const esBossDelJuego = (boss, juego) => boss.substring(2) === juego

let vidasRestantes = VIDAS;
const vidas = document.querySelectorAll('.vida');

const haGanado = () =>
    document.querySelectorAll('.hueco .ok').length === NBOSSESPJUEGO

const partidaTerminada = () => vidasRestantes <= 0 || haGanado()

const bloquearCartas = () => {
    document.querySelector('#boss-cartas').classList.add('bloqueado')
}

const bajarVidas = () => {
    if (vidasRestantes > 0) {
        vidasRestantes--
        vidas[vidasRestantes].src = 'assets/vidas/empty_heart.webp'

        if (vidasRestantes === 0) {
            bloquearCartas()   // game over
        }
    }
}

const reiniciarVidas = () => {
    vidasRestantes = VIDAS
    document.querySelector('#boss-cartas').classList.remove('bloqueado')
    vidas.forEach(vida => {
        vida.src = 'assets/vidas/full_heart.webp'
    })
}


let juegosDeck = getJuegosDeck()
let bossesDeck = getBossesDeck()
let juegoSeleccionado;
btnConfigJuego()
btnConfigBoss()