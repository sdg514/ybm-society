if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'1-1-2', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:12, target:gPath+'/'+gId, icon:'', title:'① 분단으로 사람들은 어떤 어려움을 겪고 있을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:12, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:12, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:12, target:gPath+'/'+gId, icon:'본문 학습', title:'분단으로 나타난 문제'});
	step.push({info:iId, id:++gId, mode:mode, page:14, target:gPath+'/'+gId, icon:'활동', title:'전쟁과 분단으로 나타난 문제 조사하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:15, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:15, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
