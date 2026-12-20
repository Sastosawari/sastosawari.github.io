/* "Install the app": shows an Install button where the browser allows it, plus help text for iPhone. */
(function(){
var deferred=null;
var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
function buttons(){return [].slice.call(document.querySelectorAll('.install-btn'))}
function show(on){buttons().forEach(function(b){b.hidden=!on})}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;if(!standalone)show(true)});
window.addEventListener('appinstalled',function(){deferred=null;show(false);[].forEach.call(document.querySelectorAll('.install-done'),function(n){n.hidden=false})});
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.install-btn');if(!b||!deferred)return;
  deferred.prompt();deferred.userChoice.then(function(){deferred=null;show(false)});
});
if(standalone){[].forEach.call(document.querySelectorAll('.install-done'),function(n){n.hidden=false});[].forEach.call(document.querySelectorAll('.install-help'),function(n){n.hidden=true})}
})();
