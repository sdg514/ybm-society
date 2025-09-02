/*<홈 화면>*/
DEV=(function(){
	
	function initIndex(){
		
		var $screen=document.querySelector('#screen');
		
		var $qBook=document.querySelector('#quick-ebook');
		$qBook.empty();
		
		addLesson(DATAS.index);
		
		function addLesson(list){
			if(!list) return;
			
			var i=0, lens=list.length;
			
			$screen.attr('data-max',lens);
			
			var obj, $lesson, $title, idx, line;
			var subject;
			for(i; i<lens; i++){
				
				idx=i+1;
				obj=list[i];
				
				$lesson=document.createElement('div');
				$lesson.attr('data-lesson',idx);
				
				$title=document.createElement('div');
				$title.addClass('title');
				
				subject=obj.title;
				
				if(obj.line==2){
					line=' class="two"';
					if(obj.split>0){
						subject=obj.title.substring(0,obj.split)+'<br/>'+obj.title.substring(obj.split);
					};
				}else line='';
				
				$title.innerHTML='<p>'+obj.no+'단원</p><p'+line+'>'+subject+'</p>';
				
				$lesson.append($title);
				$qBook.append($lesson);
				
				addChapter($lesson, obj.list, idx);
			};
		};
		
		function addChapter($lesson, list, lessenIdx){
			if(!list) return;
			
			var i=0, lens=list.length;
			$lesson.attr('data-max', lens);
			
			for(i; i<list.length; i++){
				$lesson.append(getChapter(list[i], lessenIdx, i+1));
			};
			
			function getChapter(obj, lessenIdx, chapterIdx){
				
				var $chapter=document.createElement('div');
				$chapter.attr('data-chapter',chapterIdx).attr('data-page',obj.page);
				
				$chapter.innerHTML='<div class="tip"><p><span data-icon="'+obj.icon+'">'+obj.icon+'</span> '+obj.title+'</p></div>';
				
				$chapter.on('click', function(){
					showPopupIndex(obj, lessenIdx, chapterIdx);
				});
				
				return $chapter;
			};
		};
	};
	
	function initMenu(){
		
		document.querySelectorAll('[data-menu]').on('click', function(){
			switch(this.attr('data-menu')){
				case 'fileroom':
					USER.sandParent(USER.id.fileroom);
				break;
				case 'myClass':
					loadMyClass();
					USER.sandParent(USER.id.step);
				break;
				case 'areaFile':
					EXE.shellExecute('contents/html/fileroom-area/fileroom.exe');
				break;
				case 'load':
					PLUGINS.open('load');
				break;
				case 'help':
					PLUGINS.open('helpHome');
				break;
			};
		});
	};
	
	function loadMyClass(){
		var regist=USER.project+'.plugin.study.info';
		var value=EXE.loadValue(regist);
		if(value){
			var arr=value.split('◈');
			var depths=arr[0];
			var group=arr[1];
			if(depths){
				var depthArr=depths.split('-');
				if(depthArr&&depthArr.length==3){
					USER.depths=depthArr;
				};
			};
			if(group){
				USER.group=group;
			};
		};
	};
	
	function initSide(){
		
		var $input=document.querySelector('#quick-page>input');
		$input.on('keyup',function(){
			var key=(event.which)?event.which:event.keyCode;
			if(key==13){
				gotoBookPage();
			};
		});
		
		document.querySelector('[data-btn="go"]').on('click',function(){
			gotoBookPage();
		});
		
		function gotoBookPage(){
			var page=$input.value;
			if(page){
				page=parseInt(page);
				/*데이터 설정하기*/
				USER.set.page(page);
				/*데이터 보내기*/
				USER.sandParent(USER.id.ebook);
			}else{
				alert('교과서 페이지를 입력하세요.');
			};
		};
	};
	
	function showPopupIndex(pObj, lessenIdx, chapterIdx){
		
		var $popup=document.querySelector('#popup');
		var $content=$popup.querySelector('.popup-content');
		var $head=$popup.querySelector('.head');
		var $body=$popup.querySelector('.body');
		
		var $btnClose=$popup.querySelector('[data-btn="close"]');
		$btnClose.on('click',function(){
			$popup.hide();
		});
		
		addSubject(pObj.icon, pObj.title);
		addList(pObj.list);
		
		$popup.show();
		
		var top=($popup.offsetHeight-$content.offsetHeight)/2;
		$content.css('top',top+'px');
		
		function addSubject(icon, title){
			var _t=$head.querySelector('.subject');
			if(_t) _t.remove();
			
			var $subject=document.createElement('p');
			$subject.addClass('subject');
			$subject.innerHTML='<span data-icon="no-'+icon+'">'+icon+'</span>'+title;
			$head.append($subject);
		};
		
		function addList(list){
			$body.empty();
			
			if(list){
				for(var i=0; i<list.length; i++){
					$body.append(getItem(list[i],i+1));
				};
			};
		};
		
		function getItem(obj,groupIdx){
			
			var $ul=document.createElement('ul');
			$ul.attr('data-step',groupIdx);
			
			var $li=document.createElement('li');
			$li.innerHTML='<p>'+obj.step+'</p>';
			$ul.append($li);
			
			var $li=document.createElement('li');
			$ul.append($li);
			var $title=document.createElement('p');
			$title.addClass('title');
			$title.text(obj.title);
			$li.append($title);
			
			var $li=document.createElement('li');
			var $ebook=document.createElement('div');
			$ebook.attr('data-icon','ebook');
			$li.append($ebook);
			$ul.append($li);
			
			var $li=document.createElement('li');
			var $step=document.createElement('div');
			$step.attr('data-icon','step');
			$li.append($step);
			$ul.append($li);
			
			$title.on('click',function(){
				/*데이터 설정하기*/
				USER.set.depths([lessenIdx-1, chapterIdx-1, groupIdx-1]);
				USER.set.group(1);
				USER.set.page(obj.page);
				/*데이터 보내기*/
				USER.sandParent(USER.id.popup);
			});
			$ebook.on('click',function(){
				/*데이터 설정하기*/
				USER.set.page(obj.page);
				/*데이터 보내기*/
				USER.sandParent(USER.id.ebook);
			});
			$step.on('click',function(){
				/*데이터 설정하기*/
				USER.set.depths([lessenIdx-1, chapterIdx-1, groupIdx-1]);
				USER.set.group(1);
				USER.set.page(obj.page);
				/*데이터 보내기*/
				USER.sandParent(USER.id.step);
			});
			
			return $ul;
		};
	};
	
	/*============================================*/
	
	function startPlugins(){
		/*플러그인 기능 시작하기*/
		PLUGINS.start(
			document.querySelector('#screen'),
			function(type,datas){
				switch(type){
					case 'btns':
					break;
					case 'plugin':
						pluginEvents(datas);
					break;
				};
			}/*end*/
		);
		function pluginEvents(datas){
			switch(datas.messageMode){
				case 'gotoContent':
					gotoContent(datas);
				break;
			};
		};
		
		function gotoContent(datas){
			
			if(datas.depths) USER.depths=datas.depths;
			if(datas.group) USER.group=datas.group;
			if(datas.page) USER.page=datas.page;
			switch(datas.mode){
				case 'popup':
					USER.sandParent(USER.id.popup);
				break;
				case 'ebook':
					USER.sandParent(USER.id.ebook);
				break;
			};
		};
	};
	
return{
	ready:function(){
		/*사용자 데이터 초기화*/
		EXE.root('../../../');
		EXE.appType(USER.appType,'');
		/*사용자 데이터 초기화*/
		USER.init(USER.id.home);
		/*목차 데이터 설정*/
		mIndex=DATAS.index;
	},
	load:function(){
		/*플러그인*/
		startPlugins();
		/**/
		initIndex();
		initMenu();
		initSide();
	},
	unload:function(){}
};
}()); UTIL.init(DEV);
