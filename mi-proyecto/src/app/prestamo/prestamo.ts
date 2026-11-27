import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [FormsModule],
  selector: 'app-prestamo',
  styleUrl: './prestamo.css',
  templateUrl: './prestamo.html',
})


export class Prestamo {
  
  catalogo = [

    { implemento: ' Balon de futbol ', categoria: ' Deportes de equipo ', disponibles: 3 },
    { implemento: ' Balon de baloncesto ', categoria: ' Deportes de equipo ', disponibles: 2 },
    { implemento: ' Raqueta de tenis ', categoria: ' Deportes individuales ', disponibles: 4 },
    { implemento: ' Cuerda de salto ', categoria: ' Acondicionamiento físico ', disponibles: 5 }
  ];

  nombre: string = '';
  implemento: string = '';
  cantidad: number = 0;
  error = '';
  prestamos: any[] = [];
  siguienteId: number = 1;

  buscar(nombreImplemento: string): any {

    for (let item of this.catalogo) {

      if (item.implemento === nombreImplemento) {
        return item;
      }
    }
    return null;
  }


  registrar() {
    if (!this.nombre || !this.implemento || this.cantidad <= 0) {

      this.error = 'Por favor, complete todos los campos correctamente.';
      return;
    }

    const item = this.buscar(this.implemento);

    if (this.cantidad > item.disponibles) {

      this.error = 'Unidades insuficientes';
    }else {
      this.prestamos.push({

        id: this.siguienteId++,
        nombre: this.nombre,
        implemento: this.implemento,
        cantidad: this.cantidad,
        estado: 'Prestado'
      });


      this.siguienteId++;

      item.disponibles -= this.cantidad;

      this.nombre = '';
      this.implemento = '';
      this.cantidad = 0;
      this.error = '';
    }
  }

  devolver(prestamo: any) {

    if (prestamo.estado === 'Prestado') {
      let item = this.buscar(prestamo.implemento);
      item.disponibles += prestamo.cantidad;
      prestamo.estado = 'Devuelto';
    }
  }



  total() {
    return this.prestamos.length;
  }



  pendientes() {
    let contador = 0;
    for (let p of this.prestamos) {
      if (p.estado === 'Prestado') {
        contador++;
      }
    }

    return contador;
  }



  devueltos() {
    let contador = 0;
    for (let p of this.prestamos) {
      if (p.estado === 'Devuelto') {
        contador++;
      }
    }


    return contador;
  }
}
