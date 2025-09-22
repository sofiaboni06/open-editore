/*localStorage.setItem("nombre", "Johan Dejesus");
localStorage.setItem("Correo", "johanstiven838@gmail.com");

console.log(localStorage.getItem("Correo"));

localStorage.especialidad = "Ingeniero de Sistemas";

console.log(localStorage.especialidad);

console.log(localStorage.length);
for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    console.log(${key}: ${value});
}*/

const btncontador = document.querySelector("#btncontador")

if(localStorage.getItem("contador")===null){
    localStorage.setItem("contador", 0)
}else{
    btncontador.textContent = localStorage.getItem("contador")
}

btncontador.addEventListener("click",()=>{
    let conta = parseInt(localStorage.getItem("contador"))
    conta++;
    localStorage.setItem("contador", conta)
    btncontador.textContent = localStorage.getItem("contador")
}
)

localStorage.aprendiz= JSON.stringify(
    {"nombre":"Johan", 
    "ficha":3064875, 
    "programa":"ADSO"})
let apr = JSON.parse(localStorage.aprendiz)
console.log(localStorage.aprendiz)
console.log(apr.ficha)
