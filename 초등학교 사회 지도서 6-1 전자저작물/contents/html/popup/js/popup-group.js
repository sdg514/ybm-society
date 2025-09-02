/*<홈 화면>*/
DEV=(function(){
	
	var mPath='../../com/datas/groups/';
	
	var mIsContent=false;
	
	var mOriginInfo, mOriginStep, mOriginRoom;
	var mStepList;
	var mStepIdx;
	
	/*======================*/
	/* 초기 설정*/
	/*======================*/
	
	/**
	 * 화면 네비 설정하기 
	 */
	function startPopup(){
		loadGroupDatas(USER.depths, USER.page);
	};
	/**
	 * 툴 기능 활성화 
	 */
	function startTools(){
		
		/*버튼 이벤트 주기*/
		document.querySelectorAll('#tools [data-btn]').off().on('click',function(){
			switch(this.attr('data-btn')){
				case 'home':
					USER.sandParent(USER.id.home);
				break;
				case 'step':
					USER.sandParent(USER.id.step);
				break;
				case 'study':
				case 'study-close':
					UTIL.change.showHide(document.querySelector('#study-tools'));
				break;
				case 'save':
					/*saveMyClass();*/
					PLUGINS.open('save');
				break;
				/*
				case 'close':
					USER.sandParent(USER.from);
				break;
				*/
				case 'pointer':
					var _b=document.querySelector('body');
					if(!_b.hasClass('pointer')){
						this.addClass('on');
						pointer(_b,true);
					}else{
						this.removeClass('on');
						pointer(_b,false);
					};
				break;
			};
		});
		
		function cursorMove(e){
			var pos=UTIL.get.mouse(e);
			_c=document.querySelector('.mouse-cursor');
			_c.css({
				left:pos.x+'px',
				top:pos.y+'px'/*end*/
			});
		};
		function pointer(_t,is){
			var _c;
			if(is){
				document.documentElement.style.cursor = 'none';
				_c=document.createElement('div');
				_c.addClass('mouse-cursor');
				_t.append(_c);
				_t.addClass('pointer');
				
				window.addEventListener('mousemove', cursorMove);
			}else{
				document.documentElement.style.cursor = 'auto';
				_c=document.querySelector('.mouse-cursor');
				if(_c) _c.remove();
				_t.removeClass('pointer');
				
				window.removeEventListener('mousemove', cursorMove);
			};
		};
		
		/*버튼 이벤트 주기*/
		document.querySelector('[data-btn="index"]').off().on('click',function(){
			UTIL.change.showHide(document.querySelector('#index-view'));
		});
		
		/*버튼 이벤트 주기*/
		document.querySelector('#page').off().on('click',function(){
			var page=this.attr('data-page');
			if(page){
				USER.page=page;
				USER.sandParent(USER.id.ebook);
			};
		});
		
		/*버튼 이벤트 주기*/
		document.querySelector('[data-btn="prev"]').off().on('click',function(){
			if(this.css('display')!='none'){
				
				if(!this.attr('data-depths')){
					--mStepIdx;
					if(mStepIdx<0){
						mStepIdx=0
					};
					USER.group=mStepList[mStepIdx].id;
					
					changeIndexSelect();
					changeContent();
				}else{
					
					var dp=this.attr('data-depths').split('-');
					dp[0]=parseInt(dp[0]);
					dp[1]=parseInt(dp[1]);
					dp[2]=parseInt(dp[2]);
					
					/*불러올 파일 위치 설정*/				
					var src=mPath+(dp[0]+1)+'-'+(dp[1]+1)+'-'+(dp[2]+1)+'.js';
					
					/*파일 불러오기*/
					UTIL.load.js(src,function(){
						
						if(DATAS.group){
							
							var origin=DATAS.group.step;
							
							/*불러온 리스트 데이터*/
							if(USER.from==USER.id.step){
								mStepList=loadDatas();	
								if(!mStepList) mStepList=origin;
							}else{
								mStepList=origin;
							};
							
							/*기존 리스트 데이터*/
							USER.group=mStepList.length;
							USER.depths=dp;
							
							USER.sandParent(USER.id.popup);
						};
					});
				};
			};
		});
		/*버튼 이벤트 주기*/
		document.querySelector('[data-btn="next"]').off().on('click',function(){
			if(this.css('display')!='none'){
				
				if(!this.attr('data-depths')){
					++mStepIdx;
					if(mStepIdx>mStepList.length-1){
						mStepIdx=mStepList.length-1;
					};
					
					USER.group=mStepList[mStepIdx].id;
					
					changeIndexSelect();
					changeContent();
				}else{
					
					var dp=this.attr('data-depths').split('-');
					dp[0]=parseInt(dp[0]);
					dp[1]=parseInt(dp[1]);
					dp[2]=parseInt(dp[2]);
					
					USER.depths=dp;
					USER.group=0;
					USER.sandParent(USER.id.popup);
				};
			};
		});
	};
	
	function saveMyClass(){
		var depths=(USER.depths[0])+'-'+(USER.depths[1])+'-'+(USER.depths[2])+'◈'+USER.group;
		/*저장된 ID*/
		var regist=USER.project+'.'+USER.class+'.study-progress';
		EXE.saveValue(regist, depths);
		
		alert('진도가 저장되었습니다.');
	};
	
	/*======================*/
	/* 데이터 로드 */
	/*======================*/
	
	/**
	 *저장 데이터 불러오기 
	 */
	function loadGroupDatas(depths, page){
		USER.depths=depths;
		USER.page=page;
		
		/*불러올 파일 위치 설정*/				
		var src=mPath+(depths[0]+1)+'-'+(depths[1]+1)+'-'+(depths[2]+1)+'.js';
		
		/*파일 불러오기*/
		UTIL.load.js(src,function(){
			
			if(DATAS.group){
				
				/*기존 리스트 데이터*/
				mOriginInfo=DATAS.group.info;
				mOriginStep=DATAS.group.step;
				
				/*불러온 리스트 데이터*/
				if(USER.from==USER.id.step){
					mStepList=loadDatas();	
					if(!mStepList) mStepList=mOriginStep;
				}else{
					mStepList=mOriginStep;
				};
				
				/*화면 불러오기*/
				makePopupView();
			};
		});
	};
	
	/**
	 * 저장된 데이터 로드 
	 */
	function loadDatas(){
		/*저장된 ID*/
		var regist=USER.project+'.'+USER.id.step;
		regist+='.'+(USER.depths[0]+1)+'-'+(USER.depths[1]+1)+'-'+(USER.depths[2]+1)+'.step';
		
		/*저장 데이터 스트링*/
		var loadTxt=EXE.loadValue(regist);
		/*리턴 배열*/
		var returnArr;
		
		if(loadTxt){
		
			returnArr=[];
			
			/*데이터 오브젝트로 가공*/
			var groupArr=loadTxt.split('⊙');
			UTIL.forIn(groupArr,function(gTxt,idx){
					
				/*데이터 가공*/
				var obj={},infoID,infoState;
				var dataArr=gTxt.split('▣');
				UTIL.forIn(dataArr,function(data,idx){
					var v=data.split('◈');
					obj[v[0]]=v[1];
				});
				
				/*기존 데이터에서 찾기*/
				if(obj.mode=='step'){
					
					infoID=obj.info;
					infoState=obj.state;
				
					obj=UTIL.find.arrayToID(mOriginStep, obj.id);
					/*타이틀 정보 ID 설정*/
					if(infoID) obj.info=infoID;
					obj.state=infoState;
				};
				if(obj&&obj.state!='disabled'){
					/*데이터 저장*/
					returnArr.push(obj);
				};
			});	
		};
		
		return returnArr;
	};
	
	/*======================*/
	/* 팝업 로드 */
	/*======================*/
	
	/**
	 * 메뉴 설정하기 
	 */
	function makeIndex(){
		/*
		mOriginInfo
		mOriginStep
		mStepList
		*/
		var $IQ=document.querySelector('#quick-list');
		var $IL=document.querySelector('#index-list');
		
		$IQ.empty();
		$IL.empty();
		
		var i=0, lens=mStepList.length, obj;
		var id, $d_1, $list;
		
		for(i; i<lens; i++){
			
			obj=mStepList[i];
			
			if(id!==obj.info){
				addQuickMenu(obj.info);
				$d_1=addDepth1(obj.info);
				$IL.append($d_1);
				$list=$d_1.queryDirect('.list');
			};
			
			addDepth2($list, obj);
			
			id=obj.info;
		};
		
		changeIndexSelect();
		
		function addQuickMenu(id){
			
			var obj=mOriginInfo[id];
			if(obj){
				var $div=document.createElement('div');
					$div.attr('data-id', id);
				var $p=document.createElement('div');
					$p.text(obj.title);
					
				$div.append($p);
				$IQ.append($div);
				
				$div.on('click',function(){
					
					var obj=getIndexObjectInfo(this.attr('data-id'));
					if(obj){
						USER.group=obj.id;
					
						changeIndexSelect();
						changeContent();
					};
				});
			};
		};
		
		function addDepth1(id){
			
			var obj=mOriginInfo[id];
			
			var $div=document.createElement('div');
				$div.addClass('d-1');
			if(obj){
				$div.attr('data-id',obj.id);
				
				var $p=document.createElement('p');
				$p.addClass('title');
				$div.append($p);
				
				if(obj.title){
					var $title=document.createElement('span');
					$title.text(obj.title);
					$p.append($title);
				};
			};
			
			var $list=document.createElement('div');
				$list.addClass('list');
			$div.append($list);
			
			return $div;
		};
		
		function addDepth2($list, obj){
			
			var $div=document.createElement('div');
				$div.addClass('d-2');
				
			if(obj){
				$div.attr('data-id',obj.id);
				
				var $p=document.createElement('div');
				$p.addClass('title');
				$div.append($p);
				
				if(obj.icon){
					var $icon=document.createElement('p');
					$icon.attr('data-icon',obj.icon);
					$icon.text('['+obj.icon+']');
					$p.append($icon);
				};
				
				if(obj.title){
					var $title=document.createElement('p');
					$title.addClass('note');
					$title.text(obj.title);
					$p.append($title);
				};
				
				if(obj.sub){
					var $sub=document.createElement('span');
					$sub.addClass('sub');
					$sub.text('['+obj.sub+']');
					$title.append($sub);
				};
			};
			
			$div.on('click', function(){
				UTIL.change.showHide(document.querySelector('#index-view'), false);
				
				USER.group=this.attr('data-id');
				changeIndexSelect();
				changeContent();
			});
			
			$list.append($div);
		};
	};
	
	function changeIndexSelect(){
		
		var $IL=document.querySelector('#index-list');
		var $IQ=document.querySelector('#quick-list');
		var $re,$se;
		
		$re=$IL.querySelector('.d-2[data-id].on');
		if($re){
			$re.removeClass('on');
		};
		$se=$IL.querySelector('.d-2[data-id="'+USER.group+'"]');
		if($se){
			$se.addClass('on');
		};
		
		var obj=getIndexObjectID(USER.group);
		if(obj){
			var info=obj.info;
			$re=$IQ.querySelector('[data-id].on');
			if($re){
				$re.removeClass('on');
			};
			$se=$IQ.querySelector('[data-id="'+info+'"]');
			if($se){
				$se.addClass('on');
			};
		};
		
		if(mStepIdx<=0){
			
			var prev=Prev({list:DATAS.index},USER.depths);
			
			if(prev&&prev.state=='first'){
				mStepIdx=0;
				document.querySelector('[data-btn="prev"]').hide();
				document.querySelector('[data-btn="next"]').show();
			}else{
				document.querySelector('[data-btn="prev"]').show();
				document.querySelector('[data-btn="next"]').show();
				
				document.querySelector('[data-btn="prev"]').attr('data-depths',prev.depths.join('-'));
				document.querySelector('[data-btn="next"]').removeAttr('data-depths');
			};
		}else if(mStepIdx>=mStepList.length-1){
			
			var next=Next({list:DATAS.index},USER.depths);
			
			if(next&&next.state=='last'){
				mStepIdx=mStepList.length-1;
				document.querySelector('[data-btn="prev"]').show();
				document.querySelector('[data-btn="next"]').hide();
			}else{
				document.querySelector('[data-btn="prev"]').show();
				document.querySelector('[data-btn="next"]').show();
				
				document.querySelector('[data-btn="prev"]').removeAttr('data-depths');
				document.querySelector('[data-btn="next"]').attr('data-depths',next.depths.join('-'));
			};
		}else{
			document.querySelector('[data-btn="prev"]').show();
			document.querySelector('[data-btn="next"]').show();
			
			document.querySelector('[data-btn="prev"]').removeAttr('data-depths');
			document.querySelector('[data-btn="next"]').removeAttr('data-depths');
		};
		
		UTIL.change.showHide(document.querySelector('#index-view'), false);
	};
	
	function getIndexObjectID(id){
		
		var i=0, lens=mStepList.length, obj;
		for(i; i<lens; i++){
			obj=mStepList[i];
			if(id==obj.id){
				mStepIdx=i;
				return obj;
			};
		};
		return null;
	};
	function getIndexObjectInfo(info){
		
		var i=0, lens=mStepList.length, obj;
		for(i; i<lens; i++){
			obj=mStepList[i];
			if(info==obj.info){
				return obj;
			};
		};
		return null;
	};
	
	/**
	 * 팝업화면 만들기
	 */
	function makePopupView(){
		clearPlugins();
		/*화면 불러오기*/
		changeContent();
		/*목차 만들기*/
		makeIndex();
		/*이벤트 시작하기*/
		startTools();
	};
	/**
	 * 화면 변경하기 
	 */
	function changeContent(){
		if(mIsContent) return;
		mIsContent=true;
		
		var datas=getIndexObjectID(USER.group);
		if(!datas) return;
		
		document.querySelector('#content-info .current').text((mStepIdx+1)+'');
		document.querySelector('#content-info .total').text((mStepList.length)+'');
		
		/*페이지*/
		var $page=document.querySelector('#page');
		$page.attr('data-page', datas.page);
		$page.querySelector('span').text(datas.page);
		
		/*컨텐츠 정보*/
		var lessonObj=DATAS.index[USER.depths[0]];
		if(lessonObj){
			var $d1=document.querySelector('#path-lesson');
			$d1.innerHTML='<span class="icon">'+lessonObj.no+'.</span> <span>'+lessonObj.title+'</span>';
			$d1.attr('data-idx',USER.depths[0]);
			$d1.on('click',onPathClick);
			var chapterObj=lessonObj.list[USER.depths[1]];
			if(chapterObj){
				var $d2=document.querySelector('#path-chapter');
				$d2.innerHTML='<span class="icon">'+chapterObj.icon+'</span> <span>'+chapterObj.title+'</span>';
				$d2.attr('data-idx',USER.depths[1]);
				$d2.on('click',onPathClick);
				var stepObj=chapterObj.list[USER.depths[2]];
				if(stepObj){
					var $d3=document.querySelector('#path-step');
					$d3.innerHTML='<span class="icon">'+stepObj.step+'</span> <span>'+stepObj.title+'</span>';
					$d3.attr('data-idx',USER.depths[2]);
					$d3.on('click',onPathClick);
				};
			};
		};
		
		var src;
		if(datas.mode=='load'){
			switch(datas.icon){
				case 'img':
					target='0-image';
					src='../popup-view/0-image/index.html';
				break;
				case 'mov':
					src='../popup-view/0-video/index.html';
					target='0-video';
				break;
				default:
					src='../popup-view/0-file/index.html';
				break;
			};
		}else{
			src='../popup-view/'+datas.target+'/index.html';
		};
		
		/*객체*/
		var $view=document.querySelector('#view');
		
		/*iframe 추가하기 */
		var $ifr=document.createElement("iframe");
		$ifr.css('opacity',0);
		
		/*iframe 로드 완료 확인*/
		UTIL.iframe.load($ifr, src, function($ifr){
			UTIL.iframe.unselectRemove($view, $ifr.attr('name'));
				
			UTIL.message.iframe($ifr,{
				messageMode:'popup',
				messageType:'init',
				datas:datas/*end*/
			});
			
			$ifr.css('opacity',1);
			
			/*플러그인 정보 교체*/
			changePlugins();
			
			mIsContent=false;
		});
		
		$view.append($ifr);
	};
	
	function onPathClick(){
		
		var $parent=this.parentNode;
		var $pathList=$parent.querySelector('.path-list');
		
		if(!$pathList){
			removePathList();
			
			var id=this.attr('id');
			var d1=USER.depths[0];
			var d2=USER.depths[1];
			var d3=USER.depths[2];
			
			var selectIdx;
			var arr;
			switch(id){
				case 'path-lesson':
					selectIdx=d1;
					arr=DATAS.index;
				break;
				case 'path-chapter':
					selectIdx=d2;
					arr=DATAS.index[d1].list;
				break;
				case 'path-step':
					selectIdx=d3;
					arr=DATAS.index[d1].list[d2].list;
				break;
			};
			if(arr) makePathList(arr, selectIdx);
			
			this.addClass('on');
		}else{
			removePathList();
		};
		
		function removePathList(){
			
			document.querySelector('#path-lesson').removeClass('on');
			document.querySelector('#path-chapter').removeClass('on');
			document.querySelector('#path-step').removeClass('on');
			
			var $pls=document.querySelectorAll('.path-list');
			for(var i=0; i<$pls.length; i++){
				removeItems($pls[i]);
			};
			
			function removeItems($ps){
				var $items=$ps.querySelectorAll('p');
				$items.off();
				$ps.remove();
			};
		};
		
		function onItemClick(){
			removePathList();
			
			switch(id){
				case 'path-lesson':
					USER.depths[0]=parseInt(this.attr('data-idx'));
				break;
				case 'path-chapter':
					USER.depths[1]=parseInt(this.attr('data-idx'));
				break;
				case 'path-step':
					USER.depths[2]=parseInt(this.attr('data-idx'));
				break;
			};
			
			USER.group=1;
			
			startPopup();
		};
		
		function makePathList(arr, idx){
			
			var $div=$parent.querySelector('.path-list');
			if(!$div){
				$div=document.createElement('div');
				$div.addClass('path-list');
				
				var $p,$span;
				var obj;
				for(var i=0; i<arr.length; i++){
					obj=arr[i];
					
					$p=document.createElement('p');
					$p.on('click',onItemClick);
					$p.attr('data-idx',i);
					
					if(idx==i){
						$p.addClass('on');
					};
					
					if(obj.no){
						$span=document.createElement('span');
						$span.addClass('no');
						$span.text(obj.no+'. ');
						$p.append($span);
					};
					
					if(obj.icon){
						$span=document.createElement('span');
						$span.addClass('icon');
						$span.text(obj.icon);
						$p.append($span);
					};
					
					if(obj.step){
						$span=document.createElement('span');
						$span.addClass('step');
						$span.text(obj.step);
						$p.append($span);
					};
					
					$span=document.createElement('span');
					$span.text(obj.title);
					
					$p.append($span);
					
					$div.append($p);
				};
				
				$parent.append($div);
			}else{
				$div.remove();
			};
		};
	};
	
	/*======================*/
	/* 플러그 인*/
	/*======================*/
	
	function changePlugins(){
		
		PLUGINS.change('content',{
			type:USER.mode,
			depths:USER.depths,
			group:USER.group/*end*/
		});
		
	};
	function clearPlugins(){
		
		PLUGINS.change('clear');
		
	};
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
					TURN.gotoPage(datas);
				break;
			};
		};
	};
return{
	ready:function(){
		/*파일 초기 위치 조정*/
		EXE.root('../../');
		EXE.appType(USER.appType,'');
		/*사용자 데이터 초기화*/
		USER.init(USER.id.popup);
		/*데이터 전달 받기*/
		UTIL.message.listener(function(event){
			var obj=event.data;
			if(obj&&obj.messageMode=='popup'){
				switch(obj.messageType){
					case 'setPage':
						if(obj.page){
							var $page=document.querySelector('#page');
							$page.attr('data-page',obj.page);
							var $span=$page.querySelector('span');
							$span.text(obj.page);
						};
					break;
				};
			};
		});
	},
	load:function(){
		/*플러그인*/
		startPlugins();
		/*상단 인덱스 네비 설정*/
		startPopup();
	},
	unload:function(){}
};



/**
 * 다음 차시 가져오기 
 * @param ls(array) : index list
 * @param dp(array) : dpeths info
 * @return array : dpeths info 
 */
function Prev(ls,dp){
	if(ls==null||dp==null) return dp;
	/*기본 값 설정하기*/
	var o=PNInfo(ls,dp);
	if(!o) return null;
	
	/*마지막 위치 한 단계 전으로 설정*/
	o.cnt[o.cnt.length-1]-=1;
	
	/*리스트 위치 상태*/
	var state='middle';
	
	/*재귀함수 호출*/
	Update(dp.length-1,false);
	
	return {depths:o.cnt,state:state};
	
	/*뎁스 설정 재귀함수*/
	function Update(idx,pass){
		
		if(o.cnt[idx]<=0){
						
			if(o.cnt[idx]<0){
				
				if(idx>0){
					
					--idx;
					
					o.cnt[idx]-=1;
					
					if(o.cnt[idx]>=0){
						UTIL.forIn(o.cnt,function(v,i){
							/*하위 리스트 오브젝트 가져오기*/
							if(v<0){
								o.cnt[i]=v=ls.list.length-1;
							};
							ls=ls.list[v];
						});
					}else{
						/*재귀 함수 홀출*/
						Update(idx, true);
					};
				}else{
					state='first';
					/*모든 값 초기화 하기*/
					UTIL.forIn(o.cnt,function(v,i){
						o.cnt[i]=o.min[i];
					});
				};
			};
		};
	};
};

/**
 * 다음 차시 가져오기 
 * @param ls(array) : index list
 * @param dp(array) : dpeths info
 * @return array : dpeths info 
 */
function Next(ls,dp){
	if(ls==null||dp==null) return dp;
	/*기본 값 설정하기*/
	var o=PNInfo(ls,dp);
	if(!o) return null;
	
	/*마지막 위치 한 단계 다음으로 설정*/
	o.cnt[o.cnt.length-1]+=1;
	
	/*리스트 위치 상태*/
	var state='middle';
	
	/*재귀함수 호출*/
	Update(dp.length-1,false);
	
	return {depths:o.cnt,state:state};
	
	/*뎁스 설정 재귀함수*/
	function Update(idx,pass){
		/*마자막 위치가 마지막 위치보다 클 경우*/
		if(o.cnt[idx]>o.max[idx]){
			/*최상위 확인하고 최상위 일 경우 재귀함수 호출*/
			if(idx>0){
				/*상위 뎁스 1 증가*/
				o.cnt[idx-1]+=1;
				/*재귀 함수 홀출*/
				Update(--idx, true);
			}else{
				/*마지막 위치 설정*/
				state='last';
				/*모든 값 초기화 하기*/
				UTIL.forIn(o.cnt,function(v,i){
					o.cnt[i]=o.max[i];
				});
			};
		}else if(pass){
			/*하위 리스트 최소값 설정하기*/
			UTIL.forIn(o.cnt,function(v,i){
				/*하위 리스트 최소값 설정하기*/
				o.cnt[i]=o.min[i];
			},idx+1);
		};
	};
};

function PNInfo(ls,dp){
	if(ls==null||dp==null) return;
	
	var cnt=[],min=[],max=[];
	/*기본 뎁스 정보 셋팅하기*/
	var lens=dp.length;
	var idx;
	var isF=true;
	var isE=true;
	var state='middle';
	
	/*초기 위치 이동*/
	ls=ls;
	
	UTIL.forIn(dp,function(v,i){
		/*뎁스 위치*/
		idx=parseInt(v);
		/*뎁스 위치 설정*/
		cnt[i]=idx;
		/*최소 위치 설정*/
		min[i]=0;
		
		/*목차 리스트가 있을 경우만*/
		if(ls.list){
			/*최대 위치 설정*/
			max[i]=ls.list.length-1;
			/*설정한 범위 확인하기*/
			if(i<lens-1){
				/*다음 리스트 설정*/
				ls=ls.list[idx];
			};
		};
		/*처음 위치 확인*/
		if(cnt[i]!=min[i]) isF=false;
		/*마지막 위치 확인*/
		if(cnt[i]!=max[i]) isE=false;
	});
	/*처음과 마지막 상태값 적용*/
	if(isF) state='first';
	if(isE) state='last';
	/*옵션 리턴*/
	return {cnt:cnt,min:min,max:max,state:state};
};

}()); UTIL.init(DEV);
