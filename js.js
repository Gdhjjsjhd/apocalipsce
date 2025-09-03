const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


let jogador = {
    dia: 1,
    comida: 50,
    agua: 50,
    saude: 100,
    moral: 50,
    municao: 2000
}



function mostarStatus() {
    console.log(`\nDia: ${jogador.dia}`);
    console.log(`Comida: ${jogador.comida}`);
    console.log(`Água: ${jogador.agua}`);
    console.log(`Saúde: ${jogador.saude}`);
    console.log(`Moral: ${jogador.moral}`);
    console.log(`Munição: ${jogador.municao}\n`);
}


function eventoAleatorio() {
    const eventos = [
        () => {console.log(`Você encontrou bandidos! Você perdeu 5 munição!`);
            jogador.municao = Math.max(0, jogador.municao - 5)
        },
        () => {console.log(`Começou a chuver chuva ácida! Sua saúde caiu!`);
            jogador.saude -= 10;
        },
        () => {console.log(`Você encontrou um kit médico! Ganhou +15 de saúde!`);
            jogador.municao = Math.min(100, jogador.municao + 15);
        },
        () => {console.log(`Você encontrou uma comida poder e comeu! Perdeu 5 de comida!`);
            jogador.comida = Math.max(0, jogador.comida - 5);
        },
        () => {console.log(`Você uma garrafa d'água! Ganhou +5 de água!`);
            jogador.agua += 5;
        },
        () => {console.log(`Você encontrou um grupo de sobreviventes amigáveis! Ganhou +10 de moral!`);
            jogador.moral += 10;
        },
        () => {console.log(`Você encontrou uma comida! Ganhou +5 de comida!`);
            jogador.comida += 5;
        },
        () => {console.log(`Você adiquiriu aides! Mesnos 20 de saúde!`);
            jogador.saude -= 20;
        },

    ];


    const evento = eventos[Math.floor(Math.random() * eventos.length)];
    evento();
}


function explorarIntenso(){
    console.log(`\nVocê decidiu explorar a área...`);
    jogador.comida = Math.max(0, jogador.comida - 5);
    jogador.agua = Math.max(0, jogador.agua - 5);
    jogador.moral += 10;
    eventoAleatorio();
    eventoAleatorio();
    procimoDia();
}


function explorarLeve(){
    console.log(`\nVocê decidiu explorar a área...`);
    jogador.comida = Math.max(0, jogador.comida - 2);
    jogador.agua = Math.max(0, jogador.agua - 2);
    jogador.moral += 5;
    eventoAleatorio();
    procimoDia();
}


function descansar(){
    console.log(`\nVocê decidiu descansar...`);
    jogador.saude = Math.min(100, jogador.saude + 10);
    jogador.moral  = Math.min(100, jogador.moral + 5);
    jogador.comida = Math.max(0, jogador.comida - 3);
    jogador.agua = Math.max(0, jogador.agua - 3);
    procimoDia();
}



function negociar(){
    console.log(`\nVocê encontrou um comerciante...`);
    if (jogador.municao > 0) {
        console.log(`Você negociou 1 munição por 5 comida e 5 água.`);
        jogador.municao -=1;
        jogador.comida +=5;
        jogador.agua +=5;
        
    }else{
        console.log(`Você não tem munição para negociar.`);
    }

    procimoDia();
    
}

function procimoDia(){
    jogador.dia += 1;

    if(jogador.comida <= 0 || jogador.agua <= 0){
        jogador.saude -= 15;
        console.log(`Você está com fome ou sede! Sua saúde diminuiu!`);
    }

    if(jogador.saude <= 0){
        console.log(`\nVocê morreu! Fim de jogo.`);
        rl.close();
    }else{
        mostarMenu();
    }

}


function mostarMenu() {
    mostarStatus();
    console.log(`O que você quer fazer?`);
    console.log(`1. Explorar Intensamente (Risco maior, mas recompensas maiores)`);
    console.log(`2. Explorar Levemente (Menos risco, menos recompensas)`);
    console.log(`3. Descansar (Recupera saúde e moral, mas consome recursos)`);
    console.log(`4. Negociar com sobreviventes (Troque munição por comida e água)`);
    console.log(`5. Sair do jogo`);
    rl.question('Escolha uma opção (1-5): ', (opcao) => {
        switch (opcao) {
            case '1':
                explorarIntenso();
                break;
            case '2':
                explorarLeve();
                break;
            case '3':
                descansar();
                break;
            case '4':
                negociar();
                break;
            case '5':
                console.log('Obrigado por jogar!');
                rl.close();
                break;
            default:
                console.log('Opção inválida. Tente novamente.');
                mostarMenu();
                break;
        }
    });
}

mostarMenu();

