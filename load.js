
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
        },
        {
            "name": "Lattafa Khamrah",
            "image": "assets/lattafa.avif",
            "url": "https://www.amazon.it/Khamrah-Eau-Parfum-uomo-100/dp/B0BLGJHQLJ/ref=sr_1_1?__mk_it_IT=%C3%85M%C3%85%C5%BD%C3%95%C3%91&sr=8-1"
        },
        {
            "name": "Mouse Ergonomico",
            "image": "assets/mouse.avif",
            "url": "https://www.amazon.it/Logitech-Verticale-Ergonomico-Multi-Dispositivo-Bluetooth/dp/B07FNHV4MW/ref=sr_1_24?sr=8-24"
        },
        {
            "name": "shaker",
            "image": "assets/shaker.avif",
            "url": "https://www.amazon.it/apolliner-millilitri750-professionale-Resistente-Raffinato/dp/B09YKLHR66/ref=sr_1_20?__mk_it_IT=%C3%85M%C3%85%C5%BD%C3%95%C3%91&sr=8-20"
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
            <img src="${load.image}" alt="${load.name}">
            <a href="${load.url}" target="_blank" rel="noopener noreferrer">Scegli me</a>
        `;

        container.appendChild(child);
    });
})