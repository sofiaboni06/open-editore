const url = "https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/productos_ferreteria.json";
let listaProductos = []

if (localStorage.contador===undefined){
    localStorage.contador = 0 
    document.querySelector("#txtContador").value=0
}else{
    document.querySelector("#txtContador").value=localStorage.contador

}
function addcar(){
    let contador = parseInt(localStorage.contador)
    contador++
    localStorage.contador=contador
    document.querySelector("#txtContador").value=localStorage.contador
}

fetch(url)
    .then(respuesta => respuesta.json())
    .then(productos => {
        console.log(productos);
        listaProductos=productos
        mostrarProductos()
    })
    .catch(error => (
        console.log (error))
    );

function mostrarProductos(){
    let datos = ""
    listaProductos.forEach(producto => {
        datos += "<div class = 'card col-3 mt-2 sm-2'>"
            datos += "<div class = 'card-header' fw-bold text center>"
                datos += `${producto.nombre}`
            datos += "</div>" //cierre header
            datos += "<div class='card-body text-center'>"
                datos += `<img src=${producto.foto} width='150'/>`
            datos += "</div>" //cierre body
            datos += "<div class='card-footer'>"
                datos += `Precio: $${producto.precio}`
                datos += "<button class ='btn btn-danger text-white' onclick='addcar()'>Add</button>"
            datos += "</div>"//cierre footer
        datos += "</div>"//cierre del card
    });

    console.log(datos)
    document.querySelector("#productos").innerHTML=datos
}