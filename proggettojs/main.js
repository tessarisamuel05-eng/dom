let paragrafi = document.querySelectorAll('p');
let btn = document.querySelector('.btn');
let btn2 = document.querySelector('.btn2');
let btn3 = document.querySelector('.btn3');



btn.addEventListener('click', ()=>{
   paragrafi.forEach((p, i)=>{
       if(i == 0){
           p.style.color = 'red';
       }else if(i == 1){
           p.style.color = 'blue';
       }else if(i == 2){
           p.style.color = 'green';
       }
   });
});

btn2.addEventListener('click', ()=>{
     paragrafi.forEach((p)=>{
       p.style.fontWeight = 'bold';
     });  
});

btn3.addEventListener('click', ()=>{
    paragrafi.forEach((p)=>{
        if(p.style.display === 'block'){
            p.style.display = 'none';
        }else{
            p.style.display = 'block';
        }
    });
});
