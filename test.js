const data=[];
function Person(first, last, age) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
}
document.getElementById("f1").addEventListener("submit",function(e){
    e.preventDefault();
})
function add_data(){;
    let n=data.length;
    let f=document.getElementById("fname").value;
    let l=document.getElementById("lname").value;
    let a=document.getElementById("age").value;
    document.getElementById("fname").value="";
    document.getElementById("lname").value="";
    document.getElementById("age").value="";
    console.log(f,l,a);
    data.push(new Person(f,l,a));
    if(data.length == (n+1)){
        alert("done");
    }
    // let x="";
    // for(let i of data){
    //     x += i.firstName+" "+i.lastName+" "+i.age+"<br>";
    // }
    // document.getElementById("show").innerHTML=x;
    let table=document.getElementById("data_table");
    let row=table.insertRow();
    item1=row.insertCell(0);
    item2=row.insertCell(1);
    item3=row.insertCell(2);
    item1.innerHTML=f;
    item2.innerHTML=l;
    item3.innerHTML=a;
}