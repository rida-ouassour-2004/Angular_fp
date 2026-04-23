import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { ProductService } from '../services/product.service';
@Component({
  selector: 'app-product',
  imports: [NgFor],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  products!:any;
  constructor(private productService:ProductService){

  };
  ngOnInit(): void {
    this.getAllProducts();  
  }
  getAllProducts(){
    this.products=this.productService.getAllProducts().subscribe({
      next: resp=>{
        this.products=resp;

      },
      error: err=>{console.log(err)}
      
  });
  }
  handleDelete(product:any){
   let v= confirm("are you sure you want to delete this product");
   if(v){
    this.productService.deleteProduct(product).subscribe({
      next:resp=>{
        this.getAllProducts(); 
      },
      error:err=>{console.log(err)}
    });
     this.getAllProducts();  

  }











  }
 
}
