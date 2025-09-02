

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
	var mObjCommon=FILE_COMS;
	
	var $mFnDD;
	
	return {
		start:function(datas){
			if(mObjIndex&&mObjList){
				makeIndex();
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
		EXE.downloadAs('files/자료실/단원 수업 자료/','초등학교 사회 6-1 단원 수업 자료-전체');
	};
	
	function downloadSelect(){
		var checks=document.querySelectorAll('[data-btn="checkbox"].switch');
		
		var path='files/자료실/단원 수업 자료/';
		
		var arr=[];
		if(checks&&checks.length>0){
			var $file, $icon;
			for(var i=0; i<checks.length; i++){
				$file=checks[i].parentNode;
				$icon=$file.querySelector('[data-icon]');
				if($icon) arr.push(path+$icon.attr('data-src'));
			};
			if(arr.length > 0) EXE.downloadListAs(arr, '초등학교 사회 6-1 단원 수업 자료-선택');
			else alert('선택된 자료가 없습니다.');
		}else{
			alert('선택된 자료가 없습니다.');
		};
	};
	
	function onIconClick(){
		var src=this.attr('data-src');
		EXE.download('files/자료실/단원 수업 자료/'+src);
	};
	
	/*============================================*/
	
	function makeCommon(){
		if(mObjCommon){
			
			var $Common=document.querySelector('#common');
			$Common.empty();
			
			var arr=mObjCommon[(USER.depths[0]+1)];
			var i=0, lens=arr.length;
			var obj;
			for(i; i<lens; i++){
				$Common.append(getIcon(arr[i],'li'));
			};
		};
	};
	
	function makeIndex(){
		
		makeDepth1();
		changeList();
		
		function makeDepth1(){
			
			var $d1Tgt=document.querySelector('[data-depth="1"]');
			
			var arr=[];
			var i=0, lens=mObjIndex.length;
			var obj;
			for(i; i<lens; i++){
				obj=mObjIndex[i];
				arr.push({title:obj.no+'. '+obj.title, val:i});
			};
			
			$mFnDD=$FN.Dropdown({
				id:'d-1',
				val:(USER.depths[0]),
				list:arr
			});
			$d1Tgt.append($mFnDD.element());
			$mFnDD.start(function(datas){
				switch(datas.type){
					case 'change':
						USER.depths[0]=parseInt(datas.val);
						USER.depths[1]=0;
						USER.depths[2]=0;
						
						changeList();
					break;
				};
				
			});
		};
	};
	
	function changeList(){
		if($mFnDD) $mFnDD.close();
		
		makeCommon();
		
		var $listTgt=document.querySelector('#list');
			$listTgt.empty();
		
		var objD2;
		var objD1=mObjIndex[USER.depths[0]];
		if(objD1){
			objD2=objD1.list;
		};
		
		if(objD2){
			
			var i=0, lens=objD2.length;
			
			document.querySelector('#view').attr('data-max',lens);
					
			for(i; i<lens; i++){
				addItem(objD2[i], (USER.depths[0]+1)+'-'+(i+1));
			};
		};
		
		function addItem(obj, d2Id){
			
			if(obj){
				
				var $li=document.createElement('li');
				$listTgt.append($li);
				
				$li.append(getTitle(obj));
				
				var iconArr=mObjList[d2Id];
				if(iconArr){
					var i=0, lens=iconArr.length;
					
					
					for(i; i<lens; i++){
						$li.append(getIcon(iconArr[i]));
					};
				};
			};
		};
		
		function getTitle(obj){
			
			var $div=document.createElement('div');
			var $p=document.createElement('p');
			$p.addClass('title');
			$div.append($p);
			
			var $step=document.createElement('span');
			$step.text(obj.icon);
			$p.append($step);
			
			var $title=document.createElement('span');
			$title.text(obj.title);
			$p.append($title);
			
			return $div;
		};
	};
	
	function getIcon(obj, elName){
		if(!elName) elName='div';
		
		var $div=document.createElement(elName);
		var $p=document.createElement('p');
		$div.append($p);
		
		var $check=document.createElement('span');
		$check.attr('data-btn','checkbox');
		$check.on('click',onCheckClick);
		$p.append($check);
		
		var $icon=document.createElement('span');
		$icon.attr({
			'data-icon': obj.icon,
			'data-src' : obj.src
		});
		$icon.on('click',onIconClick);
		$p.append($icon);
		
		return $div;
	};
	
	function onCheckClick(){
		if(this.hasClass('switch')){
			this.removeClass('switch');
		}else{
			this.addClass('switch');
		};
	};
	
}());