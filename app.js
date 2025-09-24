


let soat = document.querySelector('.soat');
let minut = document.querySelector('.minut');
let secund = document.querySelector('.secund');


setInterval(() => {
    let date = new Date();
    soat.textContent = date.getHours();
    minut.textContent = date.getMinutes();
    secund.textContent = date.getSeconds();

    
}, 1000);
