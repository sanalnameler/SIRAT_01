function setConsent(value){
  try{ localStorage.setItem('consent', value); }catch(e){}
  document.getElementById('consent').classList.add('hidden');
}
(function(){
  try{
    if(!localStorage.getItem('consent')){
      document.getElementById('consent').classList.remove('hidden');
    }
  }catch(e){}
})();