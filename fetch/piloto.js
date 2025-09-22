const  url = "https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/pilotos_formula1.json"
let listaPilotos=[]

fetch(url)
.then(respuesta=>respuesta.json())
.then(pilotos=>{
    console.log(pilotos)
    listaPilotos=pilotos
    mostrarPilotos()
})

.catch(error=>{
    console.log(error)

});

function mostrarPilotos(){
    let datos = ""
    listaPilotos.forEach(piloto => {
        datos += "<div class='card col-3'>"
            datos += "<div class='card-header'>"
                datos += `${piloto.nombre} ${piloto.apellido}`
            datos += "</div>"// cierre header
                datos += "<div class='card-body'>"
            datos += `<img src=${piloto.foto} width='150'/>`
                datos += "</div>"// cierre body
            datos += "<div class='card-footer'>" 
                datos += `Equipos: ${piloto.equipos[0]}`
            datos += "</div>"// cierre footer
        datos += "</div>"//cierrre 
    })
    console.log(datos)
    document.querySelector("#listaPilotos").innerHTML=datos
}