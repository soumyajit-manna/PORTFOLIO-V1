document.getElementById('f').addEventListener('submit',function(x){
x.preventDefault();
var g=function(i){return document.getElementById(i).value.trim()};
var subject='Project enquiry: '+g('t');
var body='Name: '+g('n')+'\nEmail: '+g('e')+'\nCompany: '+g('c')+'\nType: '+g('t')+'\n\n'+g('m');
var gmail='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent('mannasoumyajit47@gmail.com')+'&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
var opened=window.open(gmail,'_blank');
if(!opened){window.location.href=gmail;}
x.currentTarget.reset();
});
var sk=document.getElementById('sk');
if('IntersectionObserver' in window){new IntersectionObserver(function(a,o){if(a[0].isIntersecting){sk.classList.add('on');o.disconnect()}},{threshold:.3}).observe(sk)}else{sk.classList.add('on')}
var loader=document.getElementById('loader');
if(loader){
var dismissLoader=function(){
window.setTimeout(function(){
loader.classList.add('is-done');
document.documentElement.classList.remove('loading-active');
window.setTimeout(function(){loader.remove()},600);
},2000);
};
if(document.readyState==='complete'){dismissLoader()}else{window.addEventListener('load',dismissLoader,{once:true})}
}
