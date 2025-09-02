if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-3-4', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:96, target:gPath+'/'+gId, icon:'', title:'③ 허위 조작 정보는 왜 위험할까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:96, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:96, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:96, target:gPath+'/'+gId, icon:'본문 학습', title:'허위 조작 정보 사례'});
	step.push({info:iId, id:++gId, mode:mode, page:96, target:gPath+'/'+gId, icon:'해 보기', title:'허위 조작 정보를 만드는 까닭은 무엇일지 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:97, target:gPath+'/'+gId, icon:'활동', title:'허위 조작 정보의 피해 알아보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:97, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:97, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
