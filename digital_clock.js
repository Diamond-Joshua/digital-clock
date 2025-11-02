var hrs=document.getElementById('hrs');
var min=document.getElementById('min');
var sec=document.getElementById('sec');
setInterval(()=>{
  var counter=new Date();
  hrs.innerHTML=(counter.getHours()<10?"0":"")+counter.getHours(),'hours';
min.innerHTML=(counter.getMinutes()<10?"0":"")+counter.getMinutes();
sec.innerHTML=(counter.getSeconds()<10?"0":"")+counter.getSeconds();
},1000)