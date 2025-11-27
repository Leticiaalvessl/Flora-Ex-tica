document.addEventListener('DOMContentLoaded', function() {
    const VERSAO_DADOS = '1.1'; // Incremente quando modificar os dados
    
    if (!localStorage.getItem('versaoDados') || localStorage.getItem('versaoDados') !== VERSAO_DADOS) {
        localStorage.setItem('versaoDados', VERSAO_DADOS);
    }

    if (!localStorage.getItem('flores')) {
        const floresIniciais = [
            {
                id: 1,
                nomePopular: "Orquídea Macaco",
                nomeCientifico: "Dracula simia",
                categoria: "Orquídeas",
                descricao: "A flor desta orquídea tem um labelo (parte central) que se assemelha incrivelmente ao rosto de um macaco.",
                caracteristicas: "Floresce em qualquer época do ano, com flores que exalam aroma de laranja madura.",
                curiosidades: "O gênero Dracula refere-se à semelhança com um dragão, mas a espécie simia significa macaco.",
                cultivo: "Cultivo em estufa fria ou em locais de clima ameno, com muita sombra e umidade.",
                imagem: "https://pergunteaoagronomo.com.br/wp-content/uploads/2023/08/Ecuagenera-Europe-1024x768.jpg"
            },
            {
                id: 2,
                nomePopular: "Orquídea Sapatinho",
                nomeCientifico: "Paphiopedilum sp.",
                categoria: "Orquídeas",
                descricao: "Caracterizada por seu labelo em forma de saco ou sapato, dando um ar peculiar e exótico.",
                caracteristicas: "Folhas marmorizadas ou verdes. Flores solitárias ou em pequenos cachorros.",
                curiosidades: "O labelo em forma de armadilha ajuda a reter insetos polinizadores, garantindo a polinização.",
                cultivo: "Substrato bem drenado, sombra e alta umidade. Não gosta de divisão de mudas com frequência.",
                imagem: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Paphiopedilum_sp..jpg"
            },
            {
                id: 3,
                nomePopular: "Jade Vine",
                nomeCientifico: "Strongylodon macrobotrys",
                categoria: "Flores Tropicais",
                descricao: "Trepadeira com espetaculares cachos pendentes de flores na cor turquesa/jade, uma cor rara no reino vegetal.",
                caracteristicas: "Cachos podem ter mais de 1,5 metro. Flores com formato de garra.",
                curiosidades: "A cor é devida a um pigmento raro. É uma espécie ameaçada de extinção em seu habitat.",
                cultivo: "Cultivo difícil. Necessita de clima quente e úmido, suporte para trepar e muita luz.",
                imagem: "https://www.picturethisai.com/wiki-image/1080/153817111217569811.jpeg"
            },
            {
                id: 4,
                nomePopular: "Estrelítzia",
                nomeCientifico: "Strelitzia reginae",
                categoria: "Flores Tropicais",
                descricao: "Conhecida como Ave do Paraíso, sua flor se assemelha à cabeça de uma ave exótica.",
                caracteristicas: "Flores laranja e azuis que emergem de uma bráctea em forma de barco. Folhas grandes e oblongas.",
                curiosidades: "É a flor símbolo da cidade de Los Angeles. Seu formato é adaptado para polinização por pássaros.",
                cultivo: "Sol pleno, solo fértil e regas regulares. Tolerante ao litoral.",
                imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbBDbSoLV9gsQwHuX0K3fuA18ZEisYr3Z8Bw&s"
            },
            {
                id: 5,
                nomePopular: "Jacinto-de-Água",
                nomeCientifico: "Eichhornia crassipes",
                categoria: "Flores Aquáticas",
                descricao: "Planta flutuante com belas flores lilás e folhas brilhantes e infladas que funcionam como boias.",
                caracteristicas: "Cresce rapidamente, formando um tapete verde na superfície da água.",
                curiosidades: "É uma das piores plantas invasoras do mundo, mas é eficaz na fitorremediação (limpeza de água).",
                cultivo: "Cultivo controlado em lagos. Reproduz-se muito rápido e pode cobrir toda a superfície.",
                imagem: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Water_hyacinth.jpg/1200px-Water_hyacinth.jpg"
            },
            {
                id: 6,
                nomePopular: "Papiro",
                nomeCientifico: "Cyperus papyrus",
                categoria: "Flores Aquáticas",
                descricao: "Planta de margem, famosa por ser usada no Egito Antigo para fabricação de papel. Forma touceiras altas.",
                caracteristicas: "Hastes triangulares que terminam em um pompom de filamentos finos e verdes.",
                curiosidades: "Foi com essa planta que os papiros egípcios foram feitos. Pode atingir até 5 metros de altura.",
                cultivo: "Sol pleno, plantada na margem do lago ou em vasos sempre encharcados.",
                imagem: "https://guiadassuculentas.com/wp-content/uploads/2021/05/Cyperus-Papyrus-Um-Guia-Completo-Desta-Planta.jpg"
            },
            {
                id: 7,
                nomePopular: "Rabo-de-Galo",
                nomeCientifico: "Acalypha hispida",
                categoria: "Flores Nativas",
                descricao: "Arbusto que produz longas inflorescências pendentes, felpudas e de cor vermelha vibrante.",
                caracteristicas: "Inflorescências texturizadas que podem chegar a 50 cm. Folhas verdes e serrilhadas.",
                curiosidades: "O nome popular vem do formato e textura da inflorescência, que lembra a cauda de um galo.",
                cultivo: "Sol pleno ou meia-sombra. Solo fértil e regas regulares. Poda após a floração.",
                imagem: "https://www.picturethisai.com/wiki-image/1080/153720581827592197.jpeg"
            },
            {
                id: 8,
                nomePopular: "Brincos-de-Princesa",
                nomeCientifico: "Fuchsia hybrida",
                categoria: "Flores Nativas",
                descricao: "Arbusto com flores pendentes que parecem pequenos bailarinas, com sépalas e pétalas de cores contrastantes.",
                caracteristicas: "Flores geralmente em combinações de rosa, roxo, vermelho e branco.",
                curiosidades: "Atraem beija-flores. O nome é uma homenagem ao botânico alemão Leonhart Fuchs.",
                cultivo: "Clima ameno, meia-sombra e solo sempre úmido, mas bem drenado. Não tolera calor extremo.",
                imagem: "https://cdn.mos.cms.futurecdn.net/DzPPFnwkMhU9pBon8KMANW.jpg"
            },
            {
                id: 9,
                nomePopular: "Sarracenia",
                nomeCientifico: "Sarracenia purpurea",
                categoria: "Plantas Carnívoras",
                descricao: "Conhecida como Planta-Jarro, suas folhas tubulares formam um funil com líquido digestivo no fundo.",
                caracteristicas: "Jarros coloridos com veias que atraem insetos. Possuem uma asa que ajuda na captura.",
                curiosidades: "Os jarros podem abrigar um ecossistema completo, incluindo larvas de mosquitos imunes às enzimas.",
                cultivo: "Sol pleno, substrato sem nutrientes e constantemente úmido. Necessita de dormência no inverno.",
                imagem: "https://carnivorousplantnursery.com/cdn/shop/products/purp.purp.0918a.1_x700.jpg?v=1521839293"
            },
            {
                id: 10,
                nomePopular: "Dosera",
                nomeCientifico: "Drosera capensis",
                categoria: "Plantas Carnívoras",
                descricao: "Conhecida como Orvalhinha, possui tentáculos com uma gota de muco pegajoso que brilha ao sol, parecendo orvalho.",
                caracteristicas: "Tentáculos que se movem para envolver a presa. Muito eficaz contra mosquitos.",
                curiosidades: "É uma das carnívoras mais fáceis de cultivar e se reproduz com facilidade por sementes.",
                cultivo: "Sol pleno ou meia-sombra, substrato ácido e úmido. Muito tolerante a erros de cultivo.",
                imagem: "https://www.picturethisai.com/wiki-image/1080/157351585834336259.jpeg"
            }

        ];
    
        localStorage.setItem('flores', JSON.stringify(floresIniciais));
    }
    
    
    // Verificar se existe usuário logado
    if (!localStorage.getItem('usuarioLogado')) {
        localStorage.setItem('usuarioLogado', 'false');
    }
    
    // Verificar se existem usuários cadastrados
    if (!localStorage.getItem('usuarios')) {
        localStorage.setItem('usuarios', JSON.stringify([]));
    }
});

function buscarFlores(termo) {
    const flores = JSON.parse(localStorage.getItem('flores'));
    return flores.filter(flor => 
        flor.nomePopular.toLowerCase().includes(termo.toLowerCase()) ||
        flor.nomeCientifico.toLowerCase().includes(termo.toLowerCase()) ||
        flor.categoria.toLowerCase().includes(termo.toLowerCase())
    );
}

function adicionarFlor(flor) {
    const flores = JSON.parse(localStorage.getItem('flores'));
    const novoId = flores.length > 0 ? Math.max(...flores.map(f => f.id)) + 1 : 1;
    flor.id = novoId;
    flores.push(flor);
    localStorage.setItem('flores', JSON.stringify(flores));
    return flor;
}

function obterFlorPorId(id) {
    const flores = JSON.parse(localStorage.getItem('flores'));
    return flores.find(flor => flor.id === parseInt(id));
}

function cadastrarUsuario(usuario) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios'));
    
    // Verificar se o email já existe
    if (usuarios.some(u => u.email === usuario.email)) {
        return { sucesso: false, mensagem: "Este email já está cadastrado." };
    }
    
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    return { sucesso: true, mensagem: "Usuário cadastrado com sucesso!" };
}

function fazerLogin(email, senha) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios'));
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);
    
    if (usuario) {
        localStorage.setItem('usuarioLogado', 'true');
        localStorage.setItem('usuarioAtual', JSON.stringify(usuario));
        return { sucesso: true, mensagem: "Login realizado com sucesso!" };
    } else {
        return { sucesso: false, mensagem: "Email ou senha incorretos." };
    }
}

function fazerLogout() {
    localStorage.setItem('usuarioLogado', 'false');
    localStorage.removeItem('usuarioAtual');
}

function usuarioEstaLogado() {
    return localStorage.getItem('usuarioLogado') === 'true';
}

function obterUsuarioAtual() {
    return JSON.parse(localStorage.getItem('usuarioAtual'));
}