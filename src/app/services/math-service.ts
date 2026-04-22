import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root', //this service is available for the whole application
})
export class MathService {
  sum(values: number[]): number {
    return values.reduce((total, ele) => total + ele, 0);
  }
  average(values: number[]): number {
    return values.length ? this.sum(values) / values.length : 0;
  }
  indexOfMax(values: number[]): number {
    const max = Math.max(...values)
    return values.indexOf(max);
  }

}
