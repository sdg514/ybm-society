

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
	
	var mObjIndex=DATAS.index;
	var mObjList=FILE_LIST;
	
	var mPath='./../../../files/자료실/멀티미디어 자료/';
	var $mFnDD;
	
	return {
		start:function(datas){
			if(mObjIndex&&mObjList){
				makeIndex();
				changeList();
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
	};
	
	function downloadAll(){
		EXE.downloadAs('files/자료실/멀티미디어 자료/','초등학교 사회 6-1 멀티미디어 자료-전체');
	};
	
	function downloadSelect(){
		var checks=document.querySelectorAll('[data-btn="checkbox"].switch');
		
		var path='files/자료실/멀티미디어 자료/';
		
		var arr=[];
		if(checks&&checks.length>0){
			var $file;
			for(var i=0; i<checks.length; i++){
				$file=checks[i].parentNode;
				arr.push(path+$file.attr('data-src'));
			};
			if(arr.length > 0) EXE.downloadListAs(arr, '초등학교 사회 6-1 멀티미디어 자료-선택');
			else alert('선택된 자료가 없습니다.');
		}else{
			alert('선택된 자료가 없습니다.');
		};
	};
	
	function onMediaClick(){
		var src=this.parentNode.attr('data-src');
		EXE.download('files/자료실/멀티미디어 자료/'+src);
	};
	
	
	/*============================================*/
	
	function makeIndex(){
		
		var $nave=document.querySelector('#navi>.list');
		
		makeDepth1();
		makeDepth2();
		
		function makeDepth1(){
			
			var i=0, lens=mObjIndex.length;
			var obj;
			for(i; i<lens; i++){
				addItem(mObjIndex[i], i);
			};
			
			function addItem(obj, d1){
				
				var $li=document.createElement('li');
				
				var $d_1=document.createElement('div');
				$d_1.attr('data-d1', d1);
				$li.append($d_1);
				
				var $p=document.createElement('p');
				$d_1.append($p);
				
				var $icon=document.createElement('span');
				$icon.attr('data-icon', obj.no);
				$icon.text(obj.no+'. ');
				$p.append($icon);
				
				var $title=document.createElement('span');
				$title.text(obj.title);
				$p.append($title);
				
				var $list=document.createElement('ul');
				$li.append($list);
				
				$nave.append($li);
				
				makeDepth2($list, obj.list, d1);
			};
			
		};
		
		function makeDepth2($tgt, arr ,d1){
			if(!arr) return;
			
			var i=0, lens=arr.length;
			var obj;
			for(i; i<lens; i++){
				addItem(arr[i], i);
			};
			
			function addItem(obj, d2){
				
				var $d_2=document.createElement('li');
				$d_2.attr('data-d2', d2);
				$d_2.attr('data-d1', d1);
				
				var $p=document.createElement('p');
				$d_2.append($p);
				
				var $icon=document.createElement('span');
				$icon.attr('data-icon', obj.icon);
				$icon.text(obj.icon);
				$p.append($icon);
				
				var $title=document.createElement('span');
				$title.text(obj.title);
				$p.append($title);
				
				$tgt.append($d_2);
				
				if(USER.depths[0]==d1 && USER.depths[2]==d2){
					$d_2.addClass('on');
				};
				
				$d_2.on('click', onClick);
			};
		};
		
		function onClick(){
			$nave.querySelector('[data-d2].on').removeClass('on');
			this.addClass('on');
			
			var d1=this.attr('data-d1');
			var d2=this.attr('data-d2');
			
			USER.depths[0]=parseInt(d1);
			USER.depths[1]=parseInt(d2);
			USER.depths[2]=0;
			
			changeList();
		};
	};
	
	function changeList(){
		
		var $view=document.querySelector('#view .list');
		$view.empty();
		$view.scrollTop=0;
		
		var arr=mObjList[(USER.depths[0]+1)+'-'+(USER.depths[1]+1)];
		
		if(arr){
			var i=0, lens=arr.length;
			var obj;
			for(i; i<lens; i++){
				addItem(arr[i]);
			};
		};
		
		function addItem(obj){
			
			var $item=document.createElement('div');
			$item.attr('data-src',obj.src);
			$view.append($item);
			
			if(obj.title=='mp4'){
				var $video=document.createElement('video');
				$video.addClass('v-thumb');
				$item.append($video);
				makeVideo($video, mPath+obj.src);
			}else{
				var $image=document.createElement('img');
				$image.addClass('v-thumb');
				$image.src=mPath+obj.src;
				$image.on('click', onMediaClick);
				$item.append($image);
			};
			
			var $check=document.createElement('div');
			$check.attr('data-btn','checkbox');
			$item.append($check);
			$check.on('click', onCheckClick);
		};
	};
	
	function makeVideo($video,src){
		if(!src) return;
		
		var poster=src.split('.mp4')[0]+'.jpg';
		
		/*프리로드 자동 설정*/
		$video.preload='auto';
		/*기본 컨드롤러 숨기기*/
		$video.controls=false;
		/*볼륨 설정*/
		$video.volume=1;
		/*자동 재생 막기*/
		$video.autoplay=false;
		
		$video.poster=poster;
		$video.src=src;
		/*비디오 로드*/
		$video.load();
		
		$video.on('mouseenter', onVideoEnter);
		$video.on('mouseleave', onVideoLeave);
		$video.on('click', onMediaClick);
	};
	function onVideoEnter(){
		this.play();
	};
	function onVideoLeave(){
		this.pause();
		if(this.currentTime!=0){
			this.currentTime=0;
		};
		var v=this.currentSrc;
	    this.src='';
	    this.src=v;     
	};
	
	function onCheckClick(){
		if(this.hasClass('switch')){
			this.removeClass('switch');
		}else{
			this.addClass('switch');
		};
	};
}());