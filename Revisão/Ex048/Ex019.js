// Sistema de Check-in de voo assicrono
const passageiros = [
    {
        cpf: '123.456.789-10',
        nome: 'João Silva',
        voo: 'LA1234',
        bagagemKg: 35
    },
    {
        cpf: '234.567.890-21',
        nome: 'Maria Oliveira',
        voo: 'LA1234',
        bagagemKg: 15
    },
    {
        cpf: '345.678.901-32',
        nome: 'Pedro Santos',
        voo: 'LA5678',
        bagagemKg: 12
    },
    {
        cpf: '456.789.012-43',
        nome: 'Ana Costa',
        voo: 'LA5678',
        bagagemKg: 23
    }
];

const voos = [
    {
        codigo: 'LA1234',
        destino: 'Rio de Janeiro',
        status: 'Confirmado'
    },
    {
        codigo: 'LA5678',
        destino: 'Salvador',
        status: 'Cancelado'
    },
    {
        codigo: 'AD9012',
        destino: 'Recife',
        status: 'Confirmado'
    },
    {
        codigo: 'G31234',
        destino: 'Brasilia',
        status: 'Confirmado'
    }
];

function validarCPF(cpf) {
    if (typeof cpf !== 'string') {
        return false;
    }

    const cpfLimpo = cpf.replace(/\D/g, '');

    if (cpfLimpo.length !== 11) {
        return false;
    }

    return true;
}

async function buscarPassageiros(cpf) { 
    if (!validarCPF(cpf)) {
        throw new Error('CPF invalido!')
    }

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const achaCPF = passageiros.find(
                buscarCPF => buscarCPF.cpf === cpf)

            if (!achaCPF) {
                reject(new Error('Cadastro não encontrado!'))
            } else {
                resolve(achaCPF)
            }
        }, 2000)
    })
}

function verificaVoo(codigoVoo) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const AcharVoo = voos.find(
                achVoo => achVoo.codigo === codigoVoo)

            if (!AcharVoo || AcharVoo.status === 'Cancelado') {
                reject(new Error('Voo não encontrado ou cancelado!'))
            } else {
                resolve(AcharVoo)
            }
        }, 2000)
    })
}

async function realizarCheckin(cpf) {
    try {
        const bscPass = await buscarPassageiros(cpf)
        const velVoo = await verificaVoo(bscPass.voo)
        const desBagagem = await despacharBagagem(bscPass.bagagemKg)

        console.log(`Check-in aprovado para ${bscPass.nome} - Destino: ${velVoo.destino} - ${desBagagem}`)

    } catch (error) {
        console.log(`Check-in falhou para ${cpf}: ${error.message}`)
    }
}

async function despacharBagagem(pesoKG) {
        return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (typeof pesoKG !== "number" || Number.isNaN(pesoKG) || pesoKG < 0) {
                reject(new Error('Peso inválido.'));
                return;
            }
            if (pesoKG > 23) {
                    reject(new Error('bagagem excedeu o limite de 23 kg'))
                    return
            }
            if (pesoKG === 0) {
                resolve((`Sem bagagem para despachar`));
            } else {
                resolve((`Bagagem de ${pesoKG}kg foi despachada`));
            }

        }, 1000);

    });
}

realizarCheckin('123.456.789-10');
realizarCheckin('234.567.890-21');
realizarCheckin('345.678.901-32');