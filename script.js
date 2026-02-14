function irASeccion2(){

    lluviaCorazones();

    setTimeout(function(){
        document.getElementById("seccion1").classList.add("oculto");
        document.getElementById("seccion2").classList.remove("oculto");
        document.getElementById("musica").play();
    },800);
}

function irASeccion3(){

    lluviaCorazones();

    setTimeout(function(){
        document.getElementById("seccion2").classList.add("oculto");
        document.getElementById("seccion3").classList.remove("oculto");
    },800);
}

function volverASeccion1(){

    document.getElementById("seccion2").classList.add("oculto");
    document.getElementById("seccion1").classList.remove("oculto");

    const musica = document.getElementById("musica");
    musica.pause();
    musica.currentTime = 0;
}

function volverASeccion2(){

    document.getElementById("seccion3").classList.add("oculto");
    document.getElementById("seccion2").classList.remove("oculto");
}

function toggleMusica(){

    const musica = document.getElementById("musica");

    if(musica.paused){
        musica.play();
    }else{
        musica.pause();
    }
}

function lluviaCorazones(){

    const contenedor = document.getElementById("corazones");

    for(let i=0;i<40;i++){

        let corazon = document.createElement("div");
        corazon.classList.add("corazon");
        corazon.innerHTML = "❤️";
        corazon.style.left = Math.random()*100 + "vw";
        corazon.style.fontSize = (Math.random()*20 + 15) + "px";

        contenedor.appendChild(corazon);

        setTimeout(()=>{
            corazon.remove();
        },2000);
    }
}
