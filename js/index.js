(function(d){var h=[];d.loadImages=function(a,e){"string"==typeof a&&(a=[a]);for(var f=a.length,g=0,b=0;b<f;b++){var c=document.createElement("img");c.onload=function(){g++;g==f&&d.isFunction(e)&&e()};c.src=a[b];h.push(c)}}})(window.jQuery||window.Zepto);
 $.fn.hasAttr = function(name) { var attr = $(this).attr(name); return typeof attr !== typeof undefined && attr !== false; };

$(document).ready(function() {
if('ontouchstart' in window) { $("html").addClass("nofixed"); }$('.cont-6').Stickyfill();initMenu($('#menu-1')[0]);
initMenu($('#menu-2')[0]);
initMenu($('#menu-3')[0]);
initMenu($('#menu-4')[0]);
initMenu($('#menu-5')[0]);
initMenu($('#menu-6')[0]);
initMenu($('#menu-7')[0]);
initMenu($('#menu-8')[0]);
initMenu($('#menu-9')[0]);
initMenu($('#menu-10')[0]);
initMenu($('#menu-11')[0]);
initMenu($('#menu-12')[0]);
initMenu($('#menu-13')[0]);

});