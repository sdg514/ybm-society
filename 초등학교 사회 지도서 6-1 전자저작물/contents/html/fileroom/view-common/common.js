

UTIL.message.listener(function(event){
	var datas=event.data;
	if(datas.messageMode=='fileroom'){
		switch(datas.messageType){
			case 'start':
				Fileroom.start(datas.datas);
			break;
		};
	};
});


Fileroom=(function(){
	
	/*사용자 데이터 초기화*/
	EXE.root('../../../', 'contents/');
	EXE.appType(USER.appType,'');
	
	var mObjList=FILE_LIST;
	
	return {
		start:function(datas){
			if(mObjList){
				makeList();
				addEvents();
			};
		},
	};
	
	/*============================================*/
	
	function addEvents(){
		document.querySelectorAll('#download [data-btn]').on('click',function(){
			switch(this.attr('data-btn')){
				case 'all':
					downloadAll();
				break;
				case 'select':
					downloadSelect();
				break;
			};
		});
		
		document.querySelector('[data-btn="game-didim"]').on('click',function(){
			UTIL.message.parent({
				messageMode:'fileroom',
				messageType:'common',
				eventType:'game-didim'
			});
		});
	};
	
	function downloadAll(){
		EXE.downloadAs('files/자료실/공통 자료/','초등학교 사회 6-1 공통 자료-전체');
	};
	
	function downloadSelect(){
		
		var checks=document.querySelectorAll('[data-btn="checkbox"].switch');
		
		var path='files/자료실/공통 자료/';
		
		var arr=[];
		if(checks&&checks.length>0){
			var $file;
			for(var i=0; i<checks.length; i++){
				$file=checks[i].parentNode;
				arr.push(path+$file.attr('data-src'));
			};
			if(arr.length > 0) EXE.downloadListAs(arr, '초등학교 사회 6-1 공통 자료-선택');
			else alert('선택된 자료가 없습니다.');
		}else{
			alert('선택된 자료가 없습니다.');
		};
	};

	function onIconClick(){
		var src=this.parentNode.attr('data-src');
		EXE.download('files/자료실/공통 자료/'+src);
	};
	
	/*============================================*/
	
	function makeList(){
		
		var $view=document.querySelector('#list');
		
		var i=0, lens=mObjList.length;
		for(i; i<lens; i++){
			addList(i+1, mObjList[i]);
		};
		
		function addList(i, arr){
			
			var $ul=$view.querySelector('.ul-'+i);
			
			var i=0, lens=arr.length;
			for(i; i<lens; i++){
				addItem($ul, arr[i]);
			};
		};
		
		function addItem($ul, obj){
			
			var $li=document.createElement('li');
			$li.attr('data-src',obj.src);
			$ul.append($li);
			
			var $check=document.createElement('span');
			$check.attr('data-btn','checkbox');
			$li.append($check);
			$check.on('click', onCheckClick);
			
			var $icon=document.createElement('span');
			$icon.attr('data-icon',obj.icon);
			$li.append($icon);
			$icon.on('click', onIconClick);
			
			var $title=document.createElement('span');
			$title.addClass('title');
			$title.text(obj.title);
			$li.append($title);
			$title.on('click', onIconClick);
		};
			
		function onCheckClick(){
			if(this.hasClass('switch')){
				this.removeClass('switch');
			}else{
				this.addClass('switch');
			};
		};
		
	};
	
}());