import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Libro{ /* Aqui se especifica que tipo de dato seran las variables */
  id:number;
  titulo:string;
  autor:string;
  editorial:string;
  anio:number;
}

@Component({
  selector: 'app-libros',
  standalone: true,
  imports:[FormsModule, CommonModule],
  templateUrl: './libros.html',
  styleUrls: ['./libros.css']
})

export class LibrosComponent{ /* Esta clase exportara como determinados los libros que nosotros eligamos, se debe tener encuenta que estos libros son posibles de eliminar en la Interface  */

  libros:Libro[] = [ /* Aqui estan guardados los libros colocados como defecto */
    {id:1,titulo:'Alas de Sangre',autor:'Rebecca Yarros',editorial:'Planeta',anio:2023},
    {id:2,titulo:'Alas de Hierro',autor:'Rebecca Yarros',editorial:'Planeta',anio:2023},
    {id:3,titulo:'Alas de Onix',autor:'Rebecca Yarros',editorial:'Planeta',anio:2025},
  ];

  nuevo:Libro={ /* Estas variables se utilizaran y apareceran en la interface cuando queramos editar o agregar un nuevo libro */
    id:0,
    titulo:'',
    autor:'',
    editorial:'',
    anio:0
  };

  editando:boolean=false; // Esta variable nos si estamos editando un registro

  agregarLibro(){ /* Esta función nos permite agregar un nuevo libro a nuestra lista de registros */

    if(!this.nuevo.titulo){ /* Envia una alerta en dodne te avisa que aun no colocas el nombre del libro y al suceder eso, te retorna a volver a registrar el libro */
      alert("El título es obligatorio");
      return;
    }

    this.libros.push({...this.nuevo});
    this.limpiarFormulario();
  }

  editarLibro(libro:Libro){ 
    this.nuevo={...libro};
    this.editando=true;
  }

  actualizarLibro(){

    const index=this.libros.findIndex(l=>l.id===this.nuevo.id);

    if(index!==-1){
      this.libros[index]={...this.nuevo};
    }

    this.editando=false;
    this.limpiarFormulario();
  }

  eliminarLibro(id:number){
    this.libros=this.libros.filter(libro=>libro.id!==id);
  }

  limpiarFormulario(){ 
    this.nuevo={
      id:0,
      titulo:'',
      autor:'',
      editorial:'',
      anio:0
    };

    this.editando=false; // Esta variable nos indica si estamos editando un registro
  }

}