const url = "https://pokeapi.co/api/v2/pokemon/"

 const tipoColor = {
                fire: "#F08030",
                water: "#6890F0",
                grass: "#78C850",
                electric: "#F8D030",
                psychic: "#F85888",
                ice: "#98D8D8",
                dragon: "#7038F8",
                dark: "#705848",
                fairy: "#EE99AC",
                normal: "#A8A878",
                fighting: "#C03028",
                flying: "#A890F0",
                poison: "#A040A0",
                ground: "#E0C068",
                rock: "#B8A038",
                bug: "#A8B820",
                ghost: "#705898",
                steel: "#B8B8D0"
            };

let anteriorLink= "";
let siguienteLink= "";

const loader = document.getElementById("loader");


const verPokemones = async (array)=>{
    try {
        
       
        // let urlsPokemons = []
        let caja = document.getElementById("caja")
        caja.innerHTML = ""; 
        for (let i = 0; i < array.length; i++) {
            const pokemon = array[i];
            // urlsPokemons.push(pokemon.url)
            let response = await fetch(pokemon.url)
            let convert = await response.json()
            
            let tipo=convert.types[0].type.name;
            let color = tipoColor[tipo];

            
            
            
            caja.innerHTML += `
            <div class="card" style="background-color:${color}">
            <div class="card-border-top">
            </div>
            <div class="img">
            <img class="imge" src="${convert.sprites.other.showdown.front_default}" 
            alt="">
            
            </div>
            
            <div class="">
                    <span class="name"> ${convert.name}</span>
                    <p class="job"> </p>

                </div>
                <button> Click </button>
                </div>`
                
            }
            
            // console.log(urlsPokemons);
            
        } catch (error) {
            console.log(error);
    }
}

const pokemon = async (urlApi) => {

    try {
        loader.style.display = "block";

        let solicitud = await fetch(urlApi)
        let data = await solicitud.json()
        let dataApi = data.results
        
        anteriorLink = data.previous;
        siguienteLink = data.next;


        verPokemones(dataApi)

    } catch (error) {
        console.log(error);
    }
    finally{
        loader.style.display="none";
    }

}


pokemon(url)


let prev = document.getElementById("prev")
prev.addEventListener("click",() =>{
    pokemon(anteriorLink);
})
let next = document.getElementById("next")
next.addEventListener("click", () => {
    pokemon(siguienteLink)
}) ;

