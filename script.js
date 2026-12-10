const images = [
    {
        src : "https://img.static-af.com/transform/f5109774-1f75-4319-8a6f-ac8356691282/?io=transform:fill,width:960,height:960&consumerid=bwp",
        title : "Air France B777",
        tag : "Aircraft"
    },
    {
        src : "https://content.presspage.com/uploads/2431/1920_An_Emirates_Airbus_A380-932722.jpg?10000",
        title : "Emirates A380",
        tag : "Aircraft"
    },
    {
        src : "https://runway-media-production.global.ssl.fastly.net/us/originals/2022/06/Delta-Used-AIrbus-A350-LATAM-Zach-Griff-44.jpg?crop=5:2,offset-x50,offset-y50",
        title : "Delta A350",
        tag : "Aircraft"
    }
]

console.log(images)
// document.querySelector(".filter-container").innerHTML = `
//     <article class="card">
//     <img
//         src = "${images[5].src}"
//         alt = "A view of a city"
//         />
//         <h3 class="card-title">${images[5].title}</h3>
//         <span class="card-tag">${images[5].tag}</span>
//     </article>


// `

images.forEach((image) => {
    document.querySelector(".filter-container").innerHTML += `
    <article class="card">
    <img
            src="${image.src}"
            alt="Some images"
        />
        ${image.title}
        <h3 class="card-title">${image.title}</h3>
        <span class="card-tag">${image.tag}</span>
        </article>
    `
})