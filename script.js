let input= document.getElementById("input")
random_no=Math.random()*10
random_no=Math.ceil(random_no)
let chances=0

function guess(){
    chances++;
    if (random_no==input.value){
        if(chances==0){
            alert("Congratulations you get gold medal")
        }
        else if (chances==1){
            alert("Congratulations you get silver medal")
        }else if(chances==2){
            alert("Congratulations you get bronze medal ")
        }else if(chances==3){
            alert(`you complited..${chances} chances try again.....`)
        }
        input.value="";
        input.focus();
        
    }
    else{
        alert("you answer is incorrect");
        input.value="";
        input.focus();
    }

}
   











