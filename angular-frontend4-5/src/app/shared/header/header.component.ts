import { Component , OnInit} from '@angular/core';
import { faAdd, faHome, faNewspaper, faPlateWheat } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit{

  iconaHome = faHome;
  iconaProducts = faNewspaper;
  iconaInsert = faAdd;
  button = faPlateWheat;

  searchValue: string;

  constructor(private router:Router) {}

  ngOnInit(): void {}

   performSearch(): void {
    if (this.searchValue) {
      this.router.navigate(['/search'], { queryParams: { str: this.searchValue } });
      this.searchValue = '';
    }
  } 
  
}
