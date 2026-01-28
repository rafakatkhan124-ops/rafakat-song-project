console.log ("js console"); 
let data;
let grid= documentr.querySelector(".grid-container");
var xhttp = new XMLHttpRequest();
var xhttp= new XMLHttpRequest();
xhttp.onreadystatechange=function(){
if (this.eadyState==4 && this.status==200){
    data=JSON.parse(xhttp.responseText);
    console.log(data);
    data.forEach(function(song){
        let card=document.createElement("div");
        card.classList.add("card");

        let textData=
        "<div class='song-title'>"+song.title+"</div"+ "<span>"+
        "future:"+song.future+"<br>"+
        "Realease date:"+song.realeaseDate+"<br>"+
        "needs Research:"+
        "</span>";
        card.innerHTML=Textdata;
        if(song.imgSrc){
            card.style.backgroudImage="url('"+song.imgSrc+")";
        }
        grid.appendChild(card);
    });
}
};
xhttp.open("GET","songdata.Json",true);
xhttp.send();

Form.Data.addEventlistener("sumbit",function(e){
e.preventDefault();
let title=titleInput.value;
let publisher=devInput.value;
let realeaseDate=releaseDataInput.value;
let gifSrc=gifInput.value;
let imgSrc=imgInput.value;
let newObj={
    "id":getNextId(),
    "title":title,
    "publiher":publisher,
    "releaseDate":releaseDate,
    "imgSrc":imgSrc,
    "gifSrc":gifSrc};
    submitData(newObj);
    form.reset();
});
