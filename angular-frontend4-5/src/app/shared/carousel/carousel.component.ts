import { Component } from '@angular/core';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent {

  path ='../../../assets/img/carousel-';

  images = [
    {
    id: 1,
    label: 'MacBook'
    },
    {
    id: 2,
    label: 'Apple'
    },
    {
    id: 3,
    label: 'Gamer case'
    }
  ];

}
