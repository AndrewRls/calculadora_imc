function calcula() {
    const metros = document.getElementById("altura").value
    const peso = document.getElementById("peso").value
    const imc = peso / (metros ** 2)
    const resultado = document.getElementsByTagName("h4")[0]
    resultado.innerText = imc.toFixed(2)
    let tab1 = document.getElementsByTagName("td")[0]
    let tab2 = document.getElementsByTagName("td")[1]
    let tab3 = document.getElementsByTagName("td")[2]
    let tab4 = document.getElementsByTagName("td")[3]
    let tab5 = document.getElementsByTagName("td")[4]
    let tab6 = document.getElementsByTagName("td")[5]
    let tab7 = document.getElementsByTagName("td")[6]
    let tab8 = document.getElementsByTagName("td")[7]
    let tab9 = document.getElementsByTagName("td")[8]
    let tab10 = document.getElementsByTagName("td")[9]
    let tab11 = document.getElementsByTagName("td")[10]
    let tab12 = document.getElementsByTagName("td")[11]
    let tab13 = document.getElementsByTagName("td")[12]
    let tab14 = document.getElementsByTagName("td")[13]
    let tab15 = document.getElementsByTagName("td")[14]

    if (imc < 18.5) {
        tab1.style.background = "orange"
        tab2.style.background = "orange"
        tab3.style.background = "orange"
    } else if (imc > 18.5 && imc < 24.9) {
        tab4.style.background = "orange"
        tab5.style.background = "orange"
        tab6.style.background = "orange"
    }else if (imc > 24.9 && imc <29.9 ){
        tab7.style.background="orange"
        tab8.style.background="orange"
        tab9.style.background="orange"
    }
    else if (imc > 29.9 && imc < 40) {
        tab10.style.background="orange"
        tab11.style.background="orange"
        tab12.style.background="orange"
    }else if (imc > 40){
        tab13.style.background="orange"
        tab14.style.background="orange"
        tab15.style.background="orange"
    }
    else {tab1.style.background="white"
}}

    const botao1 = document.getElementsByTagName("button")[0]
    botao1.addEventListener("click", calcula)

    function limpar() {
        const metros = document.getElementById("altura").value
        const peso = document.getElementById("peso").value
        const resultado = document.getElementsByTagName("h4")[0]
        resultado.innerText = ""
        metros.innerText = ""
        peso.innerText = ""
        document.location.reload()
        
    }
    const botao2 = document.getElementsByTagName("button")[1]
    botao2.addEventListener("click", limpar)

