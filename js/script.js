var inputSitename=document.getElementById('siteName')
var inputSiteurl=document.getElementById('siteUrl')
var message=document.getElementById('message')
var close=document.getElementById('close')
var allurl
var myindex
if(localStorage.getItem('product-container')==null)
{
allurl=[]
}else{
    allurl=JSON.parse(localStorage.getItem('product-container'))
    displayProduct()
}


function submit(){
    if(validationName()==true && validationUrl()==true){
         var product={
        name:inputSitename.value,
        url:inputSiteurl.value
    }
    allurl.push(product)
    console.log(allurl);
    localStorage.setItem('product-container',JSON.stringify(allurl))
    clear()
    displayProduct()
    }else{
       message.classList.remove('d-none')

    }
   
}

function clear(){
    inputSitename.value=null;
    inputSiteurl.value=null;
}

function displayProduct(){

         var cartona=" "
    for(var i=0;i<allurl.length;i++){
        cartona+=`<tr>
                        <th scope="row">${i+1}</th>
                        <td>${allurl[i].name}</td>
                        <td><button type="button" onclick="visit(${i})" class="btn visit"><i class="fa-solid pe-2 fa-eye"></i>Visit</button></td>
                        <td><button type="button" onclick="deleteProduct(${i})" class="btn btn-danger"><i class="fa-solid pe-2 fa-trash"></i>Delete</button></td>
                    </tr>`

    }
    document.getElementById('myData').innerHTML=cartona 
  

}

function deleteProduct(index){
allurl.splice(index,1)
 localStorage.setItem('product-container',JSON.stringify(allurl))
displayProduct()
}

function visit(index){
    myindex=index
    open(allurl[index].url)
}

function validationName(){
    var nameRegex = /^\w{3,}(\s+\w+)*$/;
    var namevalue=inputSitename.value

if(nameRegex.test(namevalue)==true)
{
inputSitename.classList.add('is-valid')
inputSitename.classList.remove('is-invalid')
return true
}else{
   inputSitename.classList.add('is-invalid')
   inputSitename.classList.remove('is-valid') 
}


}

function validationUrl(){
    var urlRegex = /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/;
    var urlValue=inputSiteurl.value
    if(urlRegex.test(urlValue)==true)
        {
inputSiteurl.classList.add('is-valid')
inputSiteurl.classList.remove('is-invalid')
return true
}else{
   inputSiteurl.classList.add('is-invalid')
   inputSiteurl.classList.remove('is-valid') 
}
}

function closeTab()
{
    message.classList.add('d-none')
}