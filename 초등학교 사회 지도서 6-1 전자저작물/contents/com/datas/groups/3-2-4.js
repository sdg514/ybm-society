if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-2-4', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:140, target:gPath+'/'+gId, icon:'', title:'③ 북아메리카와 남아메리카에는 어떤 국가가 있을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:140, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:140, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:140, target:gPath+'/'+gId, icon:'본문 학습', title:'북아메리카의 위치'});
	step.push({info:iId, id:++gId, mode:mode, page:140, target:gPath+'/'+gId, icon:'본문 학습', title:'북아메리카의 특징'});
	step.push({info:iId, id:++gId, mode:mode, page:140, target:gPath+'/'+gId, icon:'본문 학습', title:'북아메리카의 지도'});
	step.push({info:iId, id:++gId, mode:mode, page:141, target:gPath+'/'+gId, icon:'본문 학습', title:'남아메리카의 위치'});
	step.push({info:iId, id:++gId, mode:mode, page:141, target:gPath+'/'+gId, icon:'본문 학습', title:'남아메리카의 특징'});
	step.push({info:iId, id:++gId, mode:mode, page:141, target:gPath+'/'+gId, icon:'본문 학습', title:'북아메리카와 남아메리카의 구분'});
	step.push({info:iId, id:++gId, mode:mode, page:141, target:gPath+'/'+gId, icon:'본문 학습', title:'남아메리카의 지도'});
	step.push({info:iId, id:++gId, mode:mode, page:141, target:gPath+'/'+gId, icon:'해 보기', title:'적도가 지나가는 남아메리카의 국가 찾아보기'});
	step.push({info:iId, id:++gId, mode:mode, page:142, target:gPath+'/'+gId, icon:'본문 학습', title:'북아메리카와 남아메리카의 국가들'});
	step.push({info:iId, id:++gId, mode:mode, page:143, target:gPath+'/'+gId, icon:'활동', title:'다섯 고개 놀이 하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:143, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:143, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
