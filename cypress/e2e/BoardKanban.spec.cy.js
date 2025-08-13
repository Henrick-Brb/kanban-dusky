const boardKanbanPage = require('../pages/BoardKanbanPage')

describe('Automated Testing Kanban Home Board spec', () => {

  // Executa tudo antes de cada teste
  beforeEach(() => {
    console.log("Visiting the Kanban-dusky Website");
    cy.visit('https://kanban-dusky-five.vercel.app/');
  });

  // Testa a criação de uma nova lista usando o botão "Add another list"
  it('Create a new list using “Add another list”.', () => { //TC01

    // Criando uma nova Lista
    boardKanbanPage.CreateNewList('Teste 123');

    // Verificando se a nova lista foi criada
    boardKanbanPage.CheckingCreatedList(3);
  });

  // Testa a criação de uma nova tarefa dentro de uma lista existente
  it('Create a new task using “Add Task” within an existing list.', () => { //TC02

    // Criando uma nova tarefa
    boardKanbanPage.CreateNewTask(1, 'Teste 123');
  });

  // Testa a edição do nome de uma tarefa
  it('Edit the name of a task.', () => { //TC03

    // Fazendo a edicao do titulo da tarefa 'Wireframe das telas'
    boardKanbanPage.EditingTaskTitle('Wireframe das telas', 1, 'Nova Tarefa!');

    // Validando se o titulo foi alterado com sucesso
    boardKanbanPage.ValidatingTaskTitle('Nova Tarefa!');
  });

  // Testa a exclusão de uma tarefa individual
  it('Delete an individual task.', () => { //TC04

    // Excluindo uma Tarefa
    boardKanbanPage.DeleteTask(4);

    // Verifica se a tarefa foi apagada do board
    boardKanbanPage.validadeTaskExcluded('Wireframe das telas');
  });

  // Testa a exclusão de uma lista que contém tarefas e verifica se foi removida completamente
  it('Delete list with tasks and confirm complete removal.', () => { //TC05

    // Excluindo uma Lista com Tarefas
    boardKanbanPage.DeleteList();

    // Verifica se a lista foi apagada do board
    boardKanbanPage.validadeListExcluded();
  });

  // Testa se os dados persistem após atualizar a página
  it('Refresh the page and check if data persists.', () => { //TC06
    // Criando uma nova Lista
    boardKanbanPage.CreateNewList('Teste 123');

    // Recarrega a pagina
    boardKanbanPage.ReloadPage();

    // Verificando se a lista criada continua na pagina
    boardKanbanPage.CheckingCreatedList(3);
  });

});