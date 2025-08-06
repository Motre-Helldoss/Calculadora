var N1;
var atual;
var temp;
var Op;

function adicionarNaTela(N1){
    document.getElementById("tela").value += N1;
    if(document.getElementById("tela").value  != null){

        atual = parseFloat(document.getElementById("tela").value);
    }
    else {
        atual = 0;
    }
    
    
   
}
function operação(opc){
    Op = opc
    if(document.getElementById("tela").value != null){
        temp =parseFloat(document.getElementById("tela").value) ;
    }
    else {
        temp = 0
    }
 document.getElementById("tela").value = "";

}
function punto(){
    document.getElementById("tela").value += ".";
}

function ApagaTUDO(){
    document.getElementById("tela").value = "";
    Op = null;
    temp = null;
    atual = null;
}
function igual(){
    if(Op == "4"){
        
        document.getElementById("tela").value = temp + atual;
        temp = null;
        

    }
    if(Op == "1"){
         document.getElementById("tela").value = temp / atual;
         temp = null;
        
         
    }
     if(Op == "2"){
         document.getElementById("tela").value = temp * atual;
         temp = null;
        
    }
     if(Op == "3"){
         document.getElementById("tela").value = temp - atual;
         temp = null;
        
    }
}
