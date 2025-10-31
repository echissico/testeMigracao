import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalize'
})
export class CapitalizePipe implements PipeTransform {
  transform(value: string | null | undefined): string | null {
    if (!value) {
      return value; // Retorna null ou undefined se o valor de entrada não for uma string
    }

    return value
      .split(' ') // Separa a string em palavras
      .map(word =>
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() // Capitaliza a primeira letra de cada palavra
      )
      .join(' '); // Junta as palavras de volta em uma string
  }
}
