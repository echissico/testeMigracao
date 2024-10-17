import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: any, filterString: string, propName: string[]): any {
    if (value.length === 0 || filterString === '') {
      return value;
    }
    const resultArray = [];
    for (const item of value) {
      for (let i = 0;  i < propName.length; i++) {
        if (propName[i].includes(".")) {

          let subStr = propName[i].substring(0, propName[i].indexOf('.'))
          let subStr2 = propName[i].substring(propName[i].indexOf('.') + 1, propName[i].length)

          let item2 = item[subStr];

          if ((item2[subStr2].toString().toLowerCase()).includes(filterString.toLowerCase())) {
            resultArray.push(item);
            break;
          }
        } else {
          if ((item[propName[i]].toString().toLowerCase()).includes(filterString.toLowerCase())) {
            resultArray.push(item);
            break;
          }
        }
      }
    }
    return resultArray;
  }

}
