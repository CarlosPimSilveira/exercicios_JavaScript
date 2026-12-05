// PokeAPI
// https://pokeapi.co/api/v2/pokemon/{nomeOuNumero}

function validarTexto(txt) {
    return typeof txt === 'string' && txt.trim() !== ""
}

async function achaPokemon(poke) {
    try {
        const valPoke = validarTexto(poke)
        if (!valPoke) {
            throw new Error('Dado invalido!')
        }

        const achaPoke = await fetch(`https://pokeapi.co/api/v2/pokemon/${poke}`)
        if(!achaPoke.ok) {
            throw new Error('Erro ao consultar o usuario na API')
        }

        const dados = await achaPoke.json()
        let tipoPoke = dados.types.map((tip) => `Tipo: ${tip.types}`).join(', ')
        console.log(tipoPoke)
        console.log(`
        ID: ${dados.id}
        Nome: ${dados.name}
        Tipo: ${dados.types}
        Altura: ${dados.height}
        Peso: ${dados.weight}
        Habilidades: ${dados.abilities}`);
    } catch (error) {
        console.log(`${error.message}`)
    }
}

achaPokemon('delibird')






