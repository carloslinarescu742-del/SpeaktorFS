// ==UserScript==
// @name         Speaktor Intro Sound
// @namespace    http://tampermonkey.net/
// @version      1.0
// @match        https://speaktor.com/app/reader/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SOUND_URL = 'https://files.catbox.moe/j07x5n.mp3';

    let procesando = false;
    let clickAutomatico = false;

    document.addEventListener('click', function (e) {
console.log("CLICK", e.target);

        const boton = e.target.closest('button');
        if (!boton) return;

        if (!boton.querySelector('.lucide-play')) return;

        if (clickAutomatico) {
            clickAutomatico = false;
            return;
        }

        if (procesando) {
            e.preventDefault();
            e.stopImmediatePropagation();
            return;
        }

        procesando = true;

        e.preventDefault();
        e.stopImmediatePropagation();

 const audio = new Audio(SOUND_URL);

// Volumen del audio de la URL (0.0 a 1.0)
audio.volume = 0.3; // 30%

audio.play().catch(err => {
    console.error(err);
    procesando = false;
});

// Tu audio dura 5 segundos,
// Speaktor inicia en el segundo 3
setTimeout(() => {
    clickAutomatico = true;
    boton.click();
    procesando = false;
}, 3000);

    }, true);

})();
