// Buscador de endereço real (API viaCep)

function validarCEP(cep) {
    if (typeof cep !== 'string') {
        return false;
    }

    const cepLimpo = cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
        return false;
    }

    return cepLimpo;
}
//https://viacep.com.br/ws/  /json/
async function buscarEndereco(cep) {
    try {
        const valCep = validarCEP(cep)
        if (!valCep) {
            throw new Error('CEP invalido! deve conter 8 dígitos!')
        }
        const achaCEP = await fetch("https://viacep.com.br/ws/valCep/json/")
    } catch (error) {
        console.log(`${error.message}`)
    }
}

buscarEndereco('13458-559')


