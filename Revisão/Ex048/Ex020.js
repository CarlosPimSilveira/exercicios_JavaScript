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
        const achaCEP = await fetch(`https://viacep.com.br/ws/${valCep}/json/`)
        if (!achaCEP.ok) {
            throw new Error('Erro ao consultar o CEP na API!')
        }
        const dados = await achaCEP.json()
        if(dados.erro) {
            throw new Error('CEP não encontrado!')
        }
        console.log(`CEP: ${dados.cep} 
logradouro: ${dados.logradouro} 
bairro: ${dados.bairro}
localidade: ${dados.localidade} 
UF: ${dados.uf}`)
    } catch (error) {
        console.log(`${error.message}`)
    }
}

buscarEndereco('01001-000')
buscarEndereco('13458-558')
buscarEndereco('123')


//01001-000 13777-777