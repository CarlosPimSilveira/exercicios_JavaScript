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
    
}


