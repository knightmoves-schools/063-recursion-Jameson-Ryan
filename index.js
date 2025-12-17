function markAsDone(todos) {
    return transform(0, todos, []);
}

function transform(index, todos, modifiedTodos){
    if(index < todos.length){
        modifiedTodos[index] = 'done - ' + todos[index];
        index++;
        return transform(index, todos, modifiedTodos);
    }else{
        return modifiedTodos
    }
}
