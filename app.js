let passwordinput=document.getElementById('password');
let lengthinput=document.getElementById('length');


function Generate(){
    let lengthinput=document.getElementById('length');
    let chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890-=][;^*%$@<!></{}()>+_#?.,|:';
    let password ='';
    for(let i=0;i<lengthinput.value;i++){
        password+=chars.charAt(Math.floor(Math.random()*chars.length))
    }
    document.getElementById('password').value=password;

    let lengthvalue=lengthinput.value;
    let passwordvalue=passwordinput.value;
    if(lengthvalue===''){
         swal({
        title:'Error',
        text:'Please Enter a Password Length',
        icon:'error'
    });
    }
}
function Copy(){
    let passwordinput=document.getElementById('password');
    password.select();
    document.execCommand('Copy');
         swal({
        title:'',
        text:'Your Password has been Copied!',
        icon:'success'
    });
    
}