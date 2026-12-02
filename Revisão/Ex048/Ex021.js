// consulta de perfil e repositorios no github
// https://api.github.com/users/{nomeDeUsuario}
// https://api.github.com/users/{nomeDeUsuario}/repos

function valNomeUsuario(nome) {
    return typeof txt === 'string' && txt.trim() !== ""
}

async function buscarPerfilGitHub(nome){
    try {

    const achaUser = await fetch(`https://api.github.com/users/${nome}`)
    console.log(achaUser)

    } catch (error) {
        console.log(`${error.message}`)
    }
}

buscarPerfilGitHub('')






