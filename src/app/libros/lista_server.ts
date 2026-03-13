import { Injectable } from '@angular/core';
// Este servicio actúa como un "servidor" 
// para almacenar y compartir 
// la lista de compras entre componentes
@Injectable({ providedIn: 'root' })
export class ListaService {
  private datos: any[] = [];
  actualizarLista(nuevaLista: any[]) { 
    this.datos = nuevaLista; 
  }
  obtenerLista() {
    return this.datos;
  }
}