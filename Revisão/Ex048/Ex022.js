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

        const achaPoke = await fetch(`https://pokeapi.co/api/v2/pokemon/${poke.toLowerCase()}`)
        if(!achaPoke.ok) {
            throw new Error('Pokémon não encontrado!')
        }

        const dados = await achaPoke.json()
        
        let tipoPoke = dados.types.map((tip) => tip.type.name).join(', ')
        let habilidades = dados.abilities.map((hab) => hab.ability.name).join(', ')

        console.log(`ID: ${dados.id}
Nome: ${dados.name}
Tipo: ${tipoPoke}
Altura: ${dados.height / 10} metros
Peso: ${dados.weight / 10} kg
Habilidades: ${habilidades}`);
    } catch (error) {
        console.log(`${error.message}`)
    }
}

achaPokemon('Delibird')






