import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { TodosService } from './todos.service';
import { Todo } from './todo.interface';
import {createTodoDto} from './create-todo.dto.ts/create-todo-dto'


//ecoute une requete vers localhost:3000/todos
@Controller('todos')
export class TodosController {
    //demande  notre serveur de nous fournir une instance todoService
    constructor(private readonly todoService: TodosService){}

    //pour recuperer le todo avec l'id(on doit utiliser le decorateur param)
    @Get(':id')
    findOne(@Param('id') id: string) {//on utilise '@Param('id') avec 'id' pour recuperer un objet avec cette specificite
        console.log('id', id);
        return this.todoService.findOne(id);
    }

    //recuperer les todos
    @Get()
    findAll():Todo[]{
        //fais appel a un service
        return this.todoService.findAll();
    }

    //gerer le post
    @Post()
    createTodo(@Body() newTodo: createTodoDto){//on utilise @Body pour recuperer le body envoyer en requete
        console.log(newTodo);
        this.todoService.create(newTodo);
    }

    //modifier un todo
    @Patch(':id')
    updateTodo(@Param('id') id:string, @Body() todo: createTodoDto){
        return this.todoService.update(id, todo);
    }

    //suppression
    @Delete(':id')
    deleteTodo(@Param('id') id: string){
        return this.todoService.delete(id);
    }
}
