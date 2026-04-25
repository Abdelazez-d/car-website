let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes =  document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');


function gettotal()
{
if(price.value !=''){
    let result = (+price.value + +taxes.value + +ads.value) 
    - +discount.value;
    total.innerHTML = result;
    total.style.background = 'blue';
}else{
 total.innerHTML = '' ;  
 total.style.background = '#00a8ff';

}

}
let dataPro;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product);
}else{
    dataPro = [];

}


submit.onclick = function(e){
    e.preventDefault();
    let newPro = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    dataPro.push(newPro);
    localStorage.setItem('product',   JSON.stringify(dataPro));  
    clearData()
    showData()
}




function clearData(){
title.value = '';
price.value = '';
taxes.value = '';
ads.value = '';
discount.value = '';
total.innerHTML = '';
count.value = '';
category.value = '';

}


function showData()
{

let table = '';
for(let i =0; i < dataPro.length;i++)

table +=`
<tr>

    <td>${i+1}</td>
<td>${dataPro[i].title}</td>
<td>${dataPro[i].price}</td>
<td>${dataPro[i].taxes}</td>
<td>${dataPro[i].discount}</td>
<td>${dataPro[i].total}</td>
<td>${dataPro[i].ads}</td>
<td>${dataPro[i].category}</td>
<td>
    <button onclick="updateData(${i})" id="update" >update </button>
</td>
<td><button onclick="deleteData(${i})" id="delete" >delete</button>
</td>
</tr>`
document.getElementById('tbody').innerHTML=table;

}






    








