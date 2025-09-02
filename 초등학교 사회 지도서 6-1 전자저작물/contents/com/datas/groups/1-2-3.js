if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'1-2-3', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:36, target:gPath+'/'+gId, icon:'', title:'② 민주화로 시민들의 생활은 어떻게 달라졌을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:36, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:36, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:36, target:gPath+'/'+gId, icon:'본문 학습', title:'대통령 직선제의 시행'});
	step.push({info:iId, id:++gId, mode:mode, page:36, target:gPath+'/'+gId, icon:'본문 학습', title:'지방 자치제의 시행'});
	step.push({info:iId, id:++gId, mode:mode, page:37, target:gPath+'/'+gId, icon:'본문 학습', title:'시민 사회의 발전'});
	step.push({info:iId, id:++gId, mode:mode, page:37, target:gPath+'/'+gId, icon:'해 보기', title:'내가 참여하고 싶은 활동을 고르고 그 까닭을 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:38, target:gPath+'/'+gId, icon:'본문 학습', title:'시민 참여 방법의 다양화'});
	step.push({info:iId, id:++gId, mode:mode, page:39, target:gPath+'/'+gId, icon:'활동', title:'어린이 시민 단체 만들기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:39, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:39, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
