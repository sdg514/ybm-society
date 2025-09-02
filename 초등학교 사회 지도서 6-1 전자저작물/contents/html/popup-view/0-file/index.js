/*<홈 화면>*/
UTIL.message.listener(function(event){
	
	var datas=event.data;
	
	if(datas&&datas.messageMode=='popup'){
		switch(datas.messageType){
			case 'init':
				startPopupView(datas.datas);
			break;
		};
	};
});

function startPopupView(datas){
	
	var $icon=document.querySelector('[data-icon="doc"]');
	$icon.attr('data-icon',datas.icon);
	
	if(datas.title){
		var $title=document.querySelector('.note>p');
		$title.text(datas.title);
	};
	
	var $btn=document.querySelector('[data-btn="open"]');
	$btn.on('click',function(){
		switch(datas.icon){
			case 'web':
				EXE.openWeb(datas.src);
			break;
			default :
				EXE.openFile(datas.src,true);
			break;
		};
	});
};
