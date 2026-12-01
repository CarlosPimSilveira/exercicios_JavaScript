// Buscador de endereço real (API viaCep)

function validarCEP(cep) {
    if (typeof cep !== 'string') {
        return false;
    }

    const cepLimpo = cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
        return false;
    }

    return true;
}

async function buscarEndereco(cep) {
    if (!validarCEP(cep)) {
        throw new Error('CEP invalido! deve conter 8 dígitos!')
    }
}

buscarEndereco('13458-559')


