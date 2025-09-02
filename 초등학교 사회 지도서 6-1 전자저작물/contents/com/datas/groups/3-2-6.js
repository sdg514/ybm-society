if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-2-6', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'', title:'⑤ 세계의 여러 국가를 소개해 볼까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'본문 학습', title:'세계의 여러 국가'});
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'본문 학습', title:'세계 여러 국가의 지리 정보'});
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'활동', title:'세계의 여러 국가 소개하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:148, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
