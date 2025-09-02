if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-1-3', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:118, target:gPath+'/'+gId, icon:'', title:'② 지구본과 세계 지도에서 위치는 어떻게 표현할까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:118, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:118, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:118, target:gPath+'/'+gId, icon:'본문 학습', title:'위선과 경선'});
	step.push({info:iId, id:++gId, mode:mode, page:118, target:gPath+'/'+gId, icon:'해 보기', title:'적도의 남쪽에 있는 국가 찾아보기'});
	step.push({info:iId, id:++gId, mode:mode, page:119, target:gPath+'/'+gId, icon:'본문 학습', title:'위도'});
	step.push({info:iId, id:++gId, mode:mode, page:119, target:gPath+'/'+gId, icon:'본문 학습', title:'위도와 생활 모습'});
	step.push({info:iId, id:++gId, mode:mode, page:120, target:gPath+'/'+gId, icon:'본문 학습', title:'경도'});
	step.push({info:iId, id:++gId, mode:mode, page:120, target:gPath+'/'+gId, icon:'본문 학습', title:'경도와 생활 모습'});
	step.push({info:iId, id:++gId, mode:mode, page:121, target:gPath+'/'+gId, icon:'활동', title:'위도와 경도에 따라 달라지는 생활 모습 알아보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:121, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:121, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
