let tarefas = [];

function exibirMenu() {
    console.log("\nEscolha uma opção:");
    console.log("1. Adicionar Tarefa");
    console.log("2. Listar Tarefas");
    console.log("3. Remover Tarefa");
    console.log("4. Concluir Tarefa");
    console.log("5. Sair");
}

function adicionarTarefa() {
    const nomeTarefa = prompt("Digite o nome da tarefa:");
    if (nomeTarefa && nomeTarefa.trim() !== "") {
        tarefas.push(nomeTarefa.trim());
        console.log(`Tarefa "${nomeTarefa}" adicionada!`);
    } else {
        console.log("Nome da tarefa inválido.");
    }
}

function listarTarefas() {
    if (tarefas.length === 0) {
        console.log("Nenhuma tarefa na lista.");
    } else {
        console.log("\nLista de Tarefas:");
        for (let i = 0; i < tarefas.length; i++) {
            console.log(`${i + 1}. ${tarefas[i]}`);
        }
    }
}

function removerTarefa() {
    const indice = parseInt(prompt("Digite o número da tarefa que deseja remover: ")) - 1;
    if (indice >= 0 && indice < tarefas.length) {
        const tarefaRemovida = tarefas.splice(indice, 1)[0];
        console.log(`Tarefa "${tarefaRemovida}" removida!`);
    } else {
        console.log("Índice inválido. Tente novamente.");
    }
}

function concluirTarefa() {
    const indice = parseInt(prompt("Digite o número da tarefa que deseja concluir: ")) - 1;
    if (indice >= 0 && indice < tarefas.length) {
        if (!tarefas[indice].startsWith("✅ ")) {
            tarefas[indice] = "✅ " + tarefas[indice];
            console.log(`Tarefa concluída: ${tarefas[indice]}`);
        } else {
            console.log("Esta tarefa já foi concluída.");
        }
    } else {
        console.log("Índice inválido. Tente novamente.");
    }
}

function gerenciarTarefas() {
    let sair = false;
    while (!sair) {
        exibirMenu();
        const opcao = prompt("Escolha uma das opções:\n1. Adicionar Tarefa\n2. Listar Tarefas\n3. Remover Tarefa\n4. Concluir Tarefa\n5. Sair");

        switch (opcao) {
            case "1":
                adicionarTarefa();
                break;
            case "2":
                listarTarefas();
                break;
            case "3":
                removerTarefa();
                break;
            case "4":
                concluirTarefa();
                break;
            case "5":
                sair = true;
                console.log("Saindo... Até logo!");
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}
gerenciarTarefas();