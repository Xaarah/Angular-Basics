import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';


@Component({
  selector: 'app-product-list',
  imports: [FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  //string interpolation 
  //(i) SI - normal property
  // item:string = "iphone";
  // price:number = 256475;
  // color:string = "Red"
  //(ii) SI -using object

  name = "xoxo";
  addToCart:number = 0;
  product = {
    item: "iphone",  
    price: 25496,
    color: "black",
    discount: 8.5,
    img: 'img.png',
    inStock:2
  }
  //(iii) SI - creating a method and applying SI
  getDiscountPrice() {
    return this.product.price - (this.product.price*this.product.discount / 100)
  }

  //event binding
  // onNameChange() {
  //   this.name="Mark";
  // }
  decrementValue(){
    if(this.addToCart > 0){
      this.addToCart--;
    }
  }
  incrementValue() {
    this.addToCart++;
  }

  //2-way binding
  searchText : string = "Mens Wear";
}
