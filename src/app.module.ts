import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodosModule } from './todos/todos.module';

@Module({
  imports: [TodosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

//le controler ecoute une requete et nous renvoie une reponse
//le service fourni les fonctionnalites a notre controler
//Lorsque j'ai besoin d'une fonctionnalite bien precise je creais son module ainsi que son controller et son service
