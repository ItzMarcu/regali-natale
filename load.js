
// Aggiungere ogetto regalo per vederlo online 
const regaliData = {
    "regali": [
        {
            "name": "Supporto per monitor",
            "image": "assets/supporto.avif",
            "url": "https://www.amazon.it/1home-Supporto-scrivania-installa-monitore/dp/B01N4L6MLM/ref=pd_ci_mcx_mh_mcx_views_0_title"
        },
        {
            "name": "Tastiera meccanica",
            "image": "assets/tastiera.avif",
            "url": "https://www.amazon.it/Dierya-DK68-Interruttore-Double-Shot-Compatibile/dp/B0FD7GCJP8/ref=sr_1_22?__mk_it_IT=%C3%85M%C3%85%C5%BD%C3%95%C3%91&s=electronics&sr=1-22"
        }
    ]
}

document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.regali');
    regaliData.regali.forEach(load => {
        const child = document.createElement('div');
        child.classList.add('regalo');
        child.innerHTML = `
            <p>${load.name}</p>
            <img src="${load.image}">
            <a href="${load.url}">Scegli me</a>
        `;

        container.appendChild(child);
    });
})