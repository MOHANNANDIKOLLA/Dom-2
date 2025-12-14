async function getData(){
    let res=await fetch("https://fakestoreapi.com/products")
    try {
        if(!res.ok){
            throw new Error("Something Went Wrong")
        }
        let data=await res.json();
        showData(data)
    } catch (error) {
        console.error(error.message)
    }
}
let heading=["id","name","image"]
function showData(data){
    let table=document.createElement("table")
    let tr1=document.createElement("tr")
    heading.forEach(th1=>{
        let th=document.createElement("th")
        th.innerHTML=th1;
        tr1.appendChild(th)
        table.appendChild(tr1);
    })
    let tr=document.createElement("tr")
    data.forEach(obj=>{
        let td=document.createElement("td")
        td.innerHTML=`
        <h3>Id: ${obj.id}</h3>
        <p>Title: ${obj.title}</p>
        <p>Category: ${obj.category}</p>
        <h6>Rate: ${obj.rate}</h6>
        `
        tr.appendChild(td)
    });
    table.appendChild(tr)
    document.body.appendChild(table)
}
getData()
