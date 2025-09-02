/*<홈 화면>*/
DEV=(function(){
	
	var mIsLoading=false;
	
	/*데이터 전달 받기*/
	UTIL.message.listener(function(event){
		var obj=event.data;
		if(obj){
			if(obj.messageMode=='fileroom'){
				switch(obj.messageType){
					case 'common':
						if(obj.eventType=='game-didim'){
							showGameCard();
						};
					break;
				};
			}else if(obj.messageMode=='game'){
				switch(obj.messageType){
					case 'didim':
						if(obj.eventType=='exit'){
							hideGameCard();
						};
					break;
				};
			};
		};
	});
	
	function hideGameCard(){
		var $game=document.querySelector('#game');
		$game.empty();
		$game.hide();
	};
	
	function showGameCard(){
		
		var $game=document.querySelector('#game');
		$game.empty();
		
		/*iframe 추가하기 */
		var $ifr=document.createElement("iframe");
		$game.append($ifr);
		
		/*iframe 로드 완료 확인*/
		UTIL.iframe.load($ifr, 'game-didim/didim.html', function(){
			$game.show();
		});
	};
	
	function startFileroom(){
		
		changeView('step');
		
		document.querySelectorAll('[data-btn]').on('click',function(){
			var type=this.attr('data-btn');
			switch(type){
				case 'close':
					USER.sandParent(USER.from,{from:USER.from});
				break;
				default:
					if(!mIsLoading&&!this.hasClass('on')){
						document.querySelectorAll('[data-btn].on').removeClass('on');
						this.addClass('on');
						changeView(type);
					};
				break;
			};
		});
	};
	
	function changeView(type){
		mIsLoading=true;
		
		var src='view-'+type+'/'+type+'.html';
		
		var $view=document.querySelector('#view');
		$view.empty();
		
		/*iframe 추가하기 */
		var $ifr=document.createElement("iframe");
		$view.append($ifr);
		
		/*iframe 로드 완료 확인*/
		UTIL.iframe.load($ifr, src, function($ifr){
			UTIL.iframe.unselectRemove($view, $ifr.attr('name'));
			
			UTIL.message.iframe($ifr,{
				messageMode:'fileroom',
				messageType:'start',
				datas:{depths:USER.depths}/*end*/
			});
			
			mIsLoading=false;
		});
	};
return{
	ready:function(){
		/*사용자 데이터 초기화*/
		EXE.root('../../../', 'contents/');
		EXE.appType(USER.appType,'');
		if(!EXE.is()){
			document.querySelector('body').addClass('web');
		};
		/*사용자 데이터 초기화*/
		USER.init(USER.id.fileroom);
		/*목차 데이터 설정*/
		mIndex=DATAS.index;
	},
	load:function(){
		startFileroom();
	},
	unload:function(){}
};
}()); UTIL.init(DEV);
