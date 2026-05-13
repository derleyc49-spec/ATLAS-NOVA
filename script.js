const countries = [
{
name:"Portugal",
flag:"https://flagcdn.com/w320/pt.png",
cities:["Lisboa","Porto","Braga"],
timezone:"Europe/Lisbon",
img:"https://picsum.photos/seed/portugal/600/300"
},
{
name:"Brasil",
flag:"https://flagcdn.com/w320/br.png",
cities:["São Paulo","Rio de Janeiro","Salvador"],
timezone:"America/Sao_Paulo",
img:"https://picsum.photos/seed/brazil/600/300"
},
{
name:"Japão",
flag:"https://flagcdn.com/w320/jp.png",
cities:["Tokyo","Osaka","Kyoto"],
timezone:"Asia/Tokyo",
img:"https://picsum.photos/seed/japan/600/300"
},
{
name:"EUA",
flag:"https://flagcdn.com/w320/us.png",
cities:["New York","Los Angeles","Chicago"],
timezone:"America/New_York",
img:"https://picsum.photos/seed/usa/600/300"
},
{
name:"França",
flag:"https://flagcdn.com/w320/fr.png",
cities:["Paris","Lyon","Nice"],
timezone:"Europe/Paris",
img:"https://picsum.photos/seed/france/600/300"
},
{
name:"Itália",
flag:"https://flagcdn.com/w320/it.png",
cities:["Roma","Milão","Veneza"],
timezone:"Europe/Rome",
img:"https://picsum.photos/seed/italy/600/300"
}
]

function getTime(zone){
return new Date().toLocaleTimeString("pt-PT",{timeZone:zone})
}

function render(list){

const container = document.getElementById("container")
container.innerHTML = ""

list.forEach(c=>{

container.innerHTML += `
<div class="card">

<img src="${c.img}">

<h2>
<img class="flag" src="${c.flag}">
${c.name}
</h2>

<p>Cidades: ${c.cities.join(", ")}</p>

<p>Hora local: ${getTime(c.timezone)}</p>

</div>
`

})

}

document.getElementById("search").addEventListener("input",(e)=>{

const value = e.target.value.toLowerCase()

const filtered = countries.filter(c =>
c.name.toLowerCase().includes(value)
)

render(filtered)

})

render(countries)

setInterval(()=>render(countries),1000)
