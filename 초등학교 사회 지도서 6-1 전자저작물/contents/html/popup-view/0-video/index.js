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
	
	var $video=document.querySelector('#video');
	
	var $fn=$MEDIA.Video($video,{
		src:datas.src,
		title:datas.title/*end*/
	});
};
/*
setTimeout(function(){
	startPopupView({
		title:'ddd',
		src:'./../../../files/download/aaa.mp4'	
	});
},100);
*/