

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
		EXE.downloadAs('files/자료실/차시 수업 자료/','초등학교 사회 6-1 차시 수업 자료-전체');
	};
	
	function downloadSelect(){
		
		var checks=document.querySelectorAll('[data-btn="checkbox"].switch');
		
		var path='files/자료실/차시 수업 자료/';
		
		var arr=[];
		if(checks&&checks.length>0){
			var $file, $icon;
			for(var i=0; i<checks.length; i++){
				$file=checks[i].parentNode;
				$icon=$file.querySelector('[data-icon]');
				if($icon) arr.push(path+$icon.attr('data-src'));
			};
			if(arr.length > 0) EXE.downloadListAs(arr, '초등학교 사회 6-1 차시 수업 자료-선택');
			else alert('선택된 자료가 없습니다.');
		}else{
			alert('선택된 자료가 없습니다.');
		};
	};
	
	function onIconClick(){
		var src=this.attr('data-src');
		EXE.download('files/자료실/차시 수업 자료/'+src);
	};
	/*============================================*/
	
	function makeCommon(){
		if(mObjCommon){
			
			var $Common=document.querySelector('#common');
			$Common.empty();
			
			var arr=mObjCommon[(USER.depths[0]+1)+'-'+(USER.depths[1]+1)];
			
			var i=0, lens=arr.length;
			var obj;
			for(i; i<lens; i++){
				$Common.append(getIcon(arr[i],'li'));
			};
		};
	};
	
	function makeIndex(){
		
		makeDepth1();
		makeDepth2();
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
						
						makeDepth2();
						changeList();
					break;
				};
				
			});
		};
		
		function makeDepth2(){
			
			var $d2Tgt=document.querySelector('[data-depth="2"]');
			$d2Tgt.empty();
			
			var objD1=mObjIndex[USER.depths[0]];
			if(objD1){
				var list=objD1.list;
				
				var arr=[];
				var i=0, lens=list.length;
				var obj, $div, pHtml;
				var wPercent=100/lens;
				for(i; i<lens; i++){
					obj=list[i];
					
					$div=document.createElement('div');
					$div.attr('data-val', i);
					$d2Tgt.append($div);
					$div.css('width',wPercent+'%');
					pHtml='<p><span data-icon="'+obj.icon+'">'+obj.icon+'</span> '+obj.title+'</p>';
					$div.innerHTML=pHtml;
					
					if(i==USER.depths[1]){
						$div.addClass('on');
					};
					
					$div.on('click', onClick);
				};
			};
			function onClick(){
				$d2Tgt.queryDirect('[data-val].on').removeClass('on');
				this.addClass('on');
				
				USER.depths[1]=parseInt(this.attr('data-val'));;
				USER.depths[2]=0;
				
				changeList();
			};
		};
	};
	
	function changeList(){
		if($mFnDD) $mFnDD.close();
		
		makeCommon();
		
		var $listTgt=document.querySelector('#list');
			$listTgt.empty();
		
		var stepList;
		var objD1=mObjIndex[USER.depths[0]];
		if(objD1){
			var objD2=objD1.list[USER.depths[1]];
			if(objD2) stepList=objD2.list;
		};
		
		if(stepList){
			var i=0, lens=stepList.length;
			for(i; i<lens; i++){
				addItem(stepList[i], (USER.depths[0]+1)+'-'+(USER.depths[1]+1)+'-'+(i+1));
			};
		};
		
		function addItem(obj, stepId){
			
			if(obj){
				
				var $li=document.createElement('li');
				$listTgt.append($li);
				
				$li.append(getTitle(obj));
				
				var iconArr=mObjList[stepId];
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
			$step.text(obj.step);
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
		
		if(obj.src&&obj.icon){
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
		};
		
		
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