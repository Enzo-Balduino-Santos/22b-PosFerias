function somar(event){
    event.preventDefault()

    const valor1 = document.querySelector("#n1").valueAsNumber
    const valor2 = document.querySelector("#n2").valueAsNumber

    const soma = valor1 + valor2

    const paResultado = document.querySelector("#resultado")
    paResultado.innerHTML = `Soma: ${soma}`
}