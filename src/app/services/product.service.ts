import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService  {
  products=[{id:1,name:"telephone",prix:3773,quantite:null},{id:2,name:"refregirator",prix:36,quantite:6},{id:3,name:"watch",prix:339,quantite:90}]
  constructor(private http:HttpClient){}
  
  getAllProducts():Observable<any>{
    return this.http.get("http://localhost:8080/products");
  }
  deleteProduct(product:any){
        //this.products=this.products.filter((p:any)=>{return p.id !== product.id}) }
     return this.http.delete("http://localhost:8080/products/"+product.id);  
  }
  
}
