class BoardKanbanPage {

    // Mapeamento dos elementos
    elements = {
        addListButton: () => cy.xpath("//p[contains(text(), 'Adicionar outra lista')]"),
        addListField: () => cy.xpath("//button[contains(text(), 'Adicionar Lista')]/../../input"),
        createListButton: () => cy.xpath("//button[contains(text(), 'Adicionar Lista')]"),
        addTaskField: () => cy.xpath("//button[contains(text(), 'Enviar')]/../../input"),
        createTaskButton: () => cy.xpath("//button[contains(text(), 'Enviar')]"),
        editTaskField: () => cy.xpath("//button[contains(text(), 'Editar Nome da task')]/../../input"),
        editTaskButton: () => cy.xpath("//button[contains(text(), 'Editar Nome da task')]"),

        wireframeCard: () => cy.xpath("//p[text()='Wireframe das telas']/ancestor::div[@draggable='true']"),
        uxReviewCard: () => cy.xpath("//p[text()='UX Review']/ancestor::div[@draggable='true']"),

        ToDoHeader: () => cy.xpath("//h1[contains(@class, 'board-header-title') and contains(text(), '📝  To Do')]"),
        trashIcon: () => cy.get('svg.trash'),
        trashListIcon: () => cy.get('svg[width="16"][height="16"]'),
        buttonCreate: () => cy.get('.custom-input'),
    }

    // Cria uma nova lista com o nome por parametro
    CreateNewList(title) {
        this.elements.addListButton().click();
        this.elements.addListField().type(title);
        this.elements.createListButton().click();
    }

    // Faz a verificacao de uma lista criada usando indice por parametro
    CheckingCreatedList(index) {
        this.elements.buttonCreate().eq(index).should('be.visible');
    }

    // Cria uma nova tarefa recebendo o indice da lista e o titulo da tarefa
    CreateNewTask(index, title) {
        this.elements.buttonCreate().eq(index).click();
        this.elements.addTaskField().type(title);
        this.elements.createTaskButton().click();
    }

    // Faz a edicao de um titulo de uma tarefa recebendo o titulo, indice e o titulo alterado por parametro
    EditingTaskTitle(title, index, editTitle) {
        cy.xpath(`//p[contains(text(), "${title}")]`).click();
        this.elements.buttonCreate().eq(index).click();
        this.elements.editTaskField().type(editTitle);
        this.elements.editTaskButton().click();
    }

    // Valida se o titulo alterado esta visivel
    ValidatingTaskTitle(title) {
        cy.get('body').click(100, 200);
        cy.xpath(`//p[contains(text(), "${title}")]`).should('be.visible');
    }

    // Faz a exclusao de uma tarefa recebendo um dos icons por parametro
    DeleteTask(index) {
        this.elements.trashIcon().eq(index)
            .should('not.be.visible') // Verifica se nao esta visivel
            .invoke('show') // chama o icon
            .should('be.visible').click(); // verifica que esta visivel e clica para excluir
    }

    // Valida que a tarefa nao esta mais no board
    validadeTaskExcluded(title) {
        cy.xpath(`//p[contains(text(), "${title}")]`).should('not.exist');
    }

    // Faz a exclusao da primeira lista do board
    DeleteList() {
        this.elements.trashListIcon().first()
            .should('be.visible').click(); // verifica que esta visivel e clica para excluir
    }

    // Valida que a lista nao esta mais no board
    validadeListExcluded() {
        this.elements.ToDoHeader().should('not.exist');
    }

    //Faz a pagina ser recarregada
    ReloadPage() {
        cy.reload();
    }

}




module.exports = new BoardKanbanPage();
