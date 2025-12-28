

var like=document.getElementsByClassName("like");
for(let i=0; i<like.length;i++){
    like[i].addEventListener("click", function(){
        if( like[i].firstChild.style.color=="black")
        like[i].firstChild.style.color="red"
    else 
         like[i].firstChild.style.color="black"
    })
}



var items = document.getElementsByClassName("Item");
var totalPrice = document.getElementById("total-price");
function smallprice() {
let p = [1379, 176, 249];
let total = 0;
for (let i = 0; i < items.length; i++) {
let quant = items[i].querySelector(".Quant").value;
 itemPrice = quant * p[i];
items[i].querySelector(".price").innerText = itemPrice;
total += itemPrice;
 }
totalPrice.innerText = total;
}




var signbtnplus=document.getElementsByClassName("plus-btn");
console.log(signbtnplus)
for(let i=0; i<signbtnplus.length;i++){
    signbtnplus[i].addEventListener("click", function(){
        signbtnplus[i].previousElementSibling.value++;
        smallprice()
    })
}

var signbtnminus=document.getElementsByClassName("minus-btn");
console.log(signbtnminus)
for(let i=0; i<signbtnminus.length;i++){
    signbtnminus[i].addEventListener("click", function(){
        if( signbtnminus[i].nextElementSibling.value>1)
        signbtnminus[i].nextElementSibling.value--;
    smallprice()
    
    })
}

 var signdelete=document.getElementsByClassName("delete");
 console.log(signdelete)
 for(let i=0; i<signdelete.length;i++){
     signdelete[i].addEventListener("click", function(){
       signdelete[i].parentElement.remove()
 console.log(signdelete[i])

    })
}




