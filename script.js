//forEach
const list = document.querySelector("ul")
const buttunShowAll = document.querySelector(".show-all")

//map
const buttonMapAll = document.querySelector(".mapear")
//reduce
const buttonReduceAll = document.querySelector(".somar-tudo")
//filter
const buttonFilterAll = document.querySelector(".filtrar")

// FORMATAR PREÇO
function formatarPreco(value) {
    const newValue = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })

    return newValue
}



let myLi = "" // variavel para armazenar o li


function showAll(productArray) {
    myLi = "" // limpa o li

    productArray.forEach(product => {
        myLi += // o += serve para concatenar strings 
            `
            <li>
                <img src=${product.src}>
                <p> ${product.name}</p>
                <p class="item-price"> ${formatarPreco(product.price)}</p>
            </li>
        `
    })

    list.innerHTML = myLi
}


// MAP
function mapAllShow() {
    const desconto = menuOptions.map(product => {
        return {
            ...product, // copia tudo
            price: product.price * 0.9 // altera só o preço
        }
    })

    showAll(desconto)
}

// REDUCE
function reduceAllShow() {
    const total = menuOptions.reduce((acc, product) => {
        return acc + product.price
    }, 0)

    // aparare o total no html, usando o innerHTML sobreescrevendo o innerHTML
    list.innerHTML = `
        <li>
            <p> O valor total dos itens é: </p>
            <p class="item-price"> ${formatarPreco(total)}</p>
        </li>
    `
}

// FILTER
function filterOnlyVegan() {
    const onlyVegan = menuOptions.filter(product => { // retorna um novo array
        return product.vegan === true // retorna apenas os veganos
    })

    showAll(onlyVegan) // mostra apenas os veganos
}

buttunShowAll.addEventListener("click", () => showAll(menuOptions)) // () => showAll(menuOptions) -> funcao anonima, que nao tem nome, que executa a funcao showAll(menuOptions) apertando o botao

// MAP
buttonMapAll.addEventListener("click", mapAllShow)
// REDUCE
buttonReduceAll.addEventListener("click", reduceAllShow)
// FILTER
buttonFilterAll.addEventListener("click", filterOnlyVegan)


