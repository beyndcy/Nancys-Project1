/*les paramètres du java: https://www.w3schools.com/js/js_htmldom_css.asp*/
function changement() {
    document.body.style.backgroundColor = "#342b2b";

    const divs = document.querySelectorAll("div");
    divs.forEach(div => {
        div.style.color = "#ffc760";
    });

    const h1 = document.querySelector("h1");
    h1.style.color = "#ffc760";
}

function retablir() {
    document.body.style.backgroundColor = "#d9efff";

    const divs = document.querySelectorAll("div");
    divs.forEach(div => {
        div.style.color = "#5050b6";
    });

    const h1 = document.querySelector("h1");
    h1.style.color = "#565690";
}
