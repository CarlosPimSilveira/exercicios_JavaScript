// consulta de perfil e repositorios no github
// https://api.github.com/users/{nomeDeUsuario}
// https://api.github.com/users/{nomeDeUsuario}/repos

function valNomeUsuario(nome) {
    return typeof nome === 'string' && nome.trim() !== ""
}

async function buscarPerfilGitHub(nome) {
    try {
        const valUser = valNomeUsuario(nome)
        if (!valUser) {
            throw new Error('Nome usuario invalido!')
        }

        const achaUser = await fetch(`https://api.github.com/users/${nome}`)
        if(!achaUser.ok) {
            throw new Error('Erro ao consultar o usuario na API')
        }

        const dados = await achaUser.json()
        if(dados.erro) {
            throw new Error('Usuario não encontrado!')
        }
        const nomeExibicao = dados.name || dados.login;
        const bio = dados.bio || 'Sem biografia';

        console.log(`
        Nome: ${nomeExibicao}
        Biografia: ${bio}
        Seguidores: ${dados.followers}
        Repositórios públicos: ${dados.public_repos}
        `);

        const achaRep = await fetch(`https://api.github.com/users/${nome}/repos`)
        if(!achaRep.ok) {
            throw new Error('Erro ao consultar API')
        }

        const dadosRep = await achaRep.json()
        if(dadosRep.erro) {
            throw new erro('Usuario não encontrado!')
        }
        if (dadosRep.length === 0) {
            console.log('O usuário não possui repositórios públicos!')
        } else {
            const primeirosRepos = dadosRep.slice(0, 5)
            primeirosRepos.forEach((repo) => {
                console.log(`Repositório: ${repo.name}`)
                console.log(`Linguagem: ${repo.language || 'Não informada'}`)
                console.log(`Estrelas: ${repo.stargazers_count}`)
                console.log('--------------------------')
            })
        }
    } catch (error) {
        console.log(`${error.message}`)
    }
}

buscarPerfilGitHub('CarlosPimSilveira')






