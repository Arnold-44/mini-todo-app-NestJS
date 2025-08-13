import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.interface';
import {createTodoDto} from './create-todo.dto.ts/create-todo-dto'

@Injectable()
export class TodosService {
    todos: Todo[] = [
        {
            id: 1,
            title: 'todos app',
            description: 'Create NestJs todos app',
            done: false,
        },
        {
            id: 2,
            title: 'bread',
            description: 'buy bread',
            done: true,
        },
        {
            id: 3,
            title: 'play',
            description: 'play football',
            done: true,
        },
    ];

    //pour recuperer le todo avec l'id 
    findOne(id: string){
        return this.todos.find(todos => todos.id = Number(id));//on utilise 'Number' pour caster
    }

    //on retourne ce tableau d'objet car c'est un service
    findAll():Todo[]{
        return this.todos;
    }

    //creer un todo
    create(todo: createTodoDto){
        this.todos = [...this.todos, todo];//(...this.todos c'est pour recuperer ce qui a deja ete creer et 'todo' c'est ce que l'on ajoute)
    }

    //update un todo
    update(id:string, todo:Todo){
        //recupere le todo qu'on a besoin
        const todoUpdate = this.todos.find(t => t.id === +id);//ici '+' permet de caster
        if(!todoUpdate)
            return new NotFoundException('Id introuvable .');

        //modifie ce todo
        if(todo.hasOwnProperty('done')){//On utilise 'hasOwnProperty' car c'est un booeleen
            todoUpdate.done = todo.done;
        }

        if(todo.title){
            todoUpdate.title = todo.title;
        }

        if(todo.id){
            todoUpdate.id = todo.id;
        }

        if(todo.description){
            todoUpdate.description = todo.description;
        }

        //mise a jours du tableau
        const updatedTodo = this.todos.map(t => t.id !== + id ? t : todoUpdate);
        //remplace avec le nouveau todo
        this.todos = [...updatedTodo];//attribut le contenu de ce nouveau tableau

        return {updatedTodo: 1, todo: this.todos};
    }

    //supprimer
    delete(id: string){
        const nbTodosBeforDelete = this.todos.length;
        this.todos = [...this.todos.filter(t => t.id !== +id)];//on ne reste que avec ceux dont l'id est different

        if(this.todos.length < nbTodosBeforDelete)
            return {deletedTodos: 1, nbTodos: this.todos.length};
        else
            return {deletedTodos: 0, nbTodos: this.todos.length};

    }
}
