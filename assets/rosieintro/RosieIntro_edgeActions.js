
(function($,Edge,compId){var Composition=Edge.Composition,Symbol=Edge.Symbol;
//Edge symbol: 'stage'
(function(symbolName){Symbol.bindElementAction(compId,symbolName,"${_Stage}","mousemove",function(sym,e){this.onMove(e.pageX,e.pageY);});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"document","compositionReady",function(sym,e){this.onMove=function(posX,posY){timelinecontrol=Number(posX)*20;console.log(timelinecontrol);sym.stop(timelinecontrol);}
yepnope({load:"../../scripts/EdgeCommons.js",complete:function(){EC.debug("Commons ready: "+EC.VERSION);EC.centerStage(sym);
  try {
    var $stage = sym.getComposition().getStage().getSymbolElement();
    $stage.find('[style*="fredericka-the-great"]').css('font-family', '"Fredericka the Great", serif');
  } catch(err) { console.warn('[Edge] Font normalize error', err); }
}});});
//Edge binding end
Symbol.bindElementAction(compId,symbolName,"${_Rectangle}","click",function(sym,e){
  try {
    console.log('[Edge] Rectangle clicked');
    var videoSrc='../../video/RosieFlyer.mp4';
    var $stage=sym.getComposition().getStage().getSymbolElement();
    var $overlay=$('<div id="ec-video-overlay"></div>').css({position:'absolute',left:0,top:0,width:'100%',height:'100%',background:'rgba(0,0,0,0.8)','z-index':9999,display:'flex','align-items':'center','justify-content':'center','cursor':'pointer'});
    var w=Math.floor($stage.width()*0.8),h=Math.floor($stage.height()*0.8);
    var $video=$('<video controls autoplay playsinline></video>').attr('src',videoSrc).css({width:w+'px',height:h+'px',border:'0','background-color':'#000'});
    $overlay.append($video);$overlay.appendTo($stage);$overlay.on('click',function(){$(this).remove();});
    $video.on('click',function(ev){ev.stopPropagation();});
  } catch(err) {
    console.error('[Edge] Video open error', err);
    sym.play('VID');
  }
});
//Edge binding end
Symbol.bindTriggerAction(compId,symbolName,"Default Timeline","VID",function(sym,e){
var videoSrc='../../video/RosieFlyer.mp4';
var $stage=sym.getComposition().getStage().getSymbolElement();
var $overlay=$('<div id="ec-video-overlay"></div>').css({position:'absolute',left:0,top:0,width:'100%',height:'100%',background:'rgba(0,0,0,0.8)','z-index':9999,display:'flex','align-items':'center','justify-content':'center','cursor':'pointer'});
var w=Math.floor($stage.width()*0.8),h=Math.floor($stage.height()*0.8);
var $video=$('<video controls autoplay playsinline></video>').attr('src',videoSrc).css({width:w+'px',height:h+'px',border:'0','background-color':'#000'});
$overlay.append($video);$overlay.appendTo($stage);$overlay.on('click',function(){$(this).remove();});
$video.on('click',function(ev){ev.stopPropagation();});
});
//Edge binding end
Symbol.bindSymbolAction(compId,symbolName,"creationComplete",function(sym,e){yepnope({load:"http://www.edgehero.com/edgehero.js/0.2/edgehero-0.2-min.js"});vimeolink_1='https://vimeo.com/75785446';});
//Edge binding end
})("stage");
//Edge symbol end:'stage'

//=========================================================

//Edge symbol: 'Opening'
(function(symbolName){})("Scene1");
//Edge symbol end:'Scene1'

//=========================================================

//Edge symbol: 'S1Text'
(function(symbolName){})("S1Text");
//Edge symbol end:'S1Text'

//=========================================================

//Edge symbol: 'S1Arrow'
(function(symbolName){Symbol.bindTimelineAction(compId,symbolName,"Default Timeline","complete",function(sym,e){sym.play();});
//Edge binding end
})("S1Arrow");
//Edge symbol end:'S1Arrow'

//=========================================================

//Edge symbol: 'S1SF1'
(function(symbolName){Symbol.bindTimelineAction(compId,symbolName,"Default Timeline","complete",function(sym,e){sym.play();});
//Edge binding end
})("S1SF1");
//Edge symbol end:'S1SF1'

//=========================================================

//Edge symbol: 'S1SF2'
(function(symbolName){Symbol.bindTimelineAction(compId,symbolName,"Default Timeline","complete",function(sym,e){sym.play();});
//Edge binding end
})("S1SF2");
//Edge symbol end:'S1SF2'

//=========================================================

//Edge symbol: 'S1SF3'
(function(symbolName){Symbol.bindTimelineAction(compId,symbolName,"Default Timeline","complete",function(sym,e){sym.play();});
//Edge binding end
})("S1SF3");
//Edge symbol end:'S1SF3'

//=========================================================

//Edge symbol: 'S1SF4'
(function(symbolName){Symbol.bindTimelineAction(compId,symbolName,"Default Timeline","complete",function(sym,e){sym.play();});
//Edge binding end
})("S1SF4");
//Edge symbol end:'S1SF4'

//=========================================================

//Edge symbol: 'S1Snow'
(function(symbolName){})("S1Snow");
//Edge symbol end:'S1Snow'

//=========================================================

//Edge symbol: 'Opening'
(function(symbolName){})("Opening");
//Edge symbol end:'Opening'
})(jQuery,AdobeEdge,"EDGE-605359290");