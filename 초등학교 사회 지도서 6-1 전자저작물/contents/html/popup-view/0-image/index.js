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
	if(!datas) return;
	
	var $pv=document.querySelector('#popup-view');
	
	var $img=document.querySelector('img');
	$img.on('load',function(){
		UTIL.image.fit($img);
	});
	
	$img.src=datas.src;
};

/*
setTimeout(function(){
	startPopupView({
		src:'aaa.png'	
	});
},200);
*/