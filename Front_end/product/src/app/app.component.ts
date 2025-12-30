import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'product';

  showpro=false;

  productsdb:any[]=[];

  constructor(private http:HttpClient){

  };

  productdata(form:any){
    const prod={
      productCode:form.value.code,
      productName:form.value.name,
      category:form.value.category,
      price:form.value.price
    };


    this.http.post("http://localhost:3000/api/products",prod)
    .subscribe(res=>console.log("Data posted"));

    form.reset();
  };

  productslist(){
    this.showpro=true;
    this.http.get<any>("http://localhost:3000/api/products")
    .subscribe(data=>{
      this.productsdb=data;
    })
  };

  selectedProduct: any;
getProductById(id: string) {
  this.http.get<any>(`http://localhost:3000/api/products/${id}`)
    .subscribe(data => {
      this.selectedProduct = data;
    });
}


  tobedeleted:any;
  deletebyid(id: string) {
  console.log(id); // check ID value

  this.http.delete(`http://localhost:3000/api/products/${id}`)
    .subscribe({
      next: () => {
        alert("Deleted successfully");
      },
      error: err => {
        console.log(err);
        alert("Delete failed");
      }
    });

}
updateProduct(id: string, form: any) {
  if (!id || id.length !== 24) {
    alert("Enter a valid 24-character Product ID");
    return;
  }

  const updatedData = {
  productCode: form.value.productCode,
  productName: form.value.productName,
  category: form.value.category,
  price: Number(form.value.price) // important
};


  this.http.put(`http://localhost:3000/api/products/${id}`, updatedData)
  .subscribe({
    next: () => {
      alert("Product updated successfully");
      form.reset();
      this.productslist(); // refresh table
    },
    error: (err) => {
      console.error(err);
      alert("Update failed! Check ID or form data.");
    }
  });

}
}