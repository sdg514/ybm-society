if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'1-2-5', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:44, target:gPath+'/'+gId, icon:'', title:'④ 산업화로 사람들의 생활은 어떻게 달라졌을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:44, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:44, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:44, target:gPath+'/'+gId, icon:'본문 학습', title:'산업화에 따른 사람들의 생활 모습 변화'});
	step.push({info:iId, id:++gId, mode:mode, page:44, target:gPath+'/'+gId, icon:'본문 학습', title:'교통과 통신의 발달에 따른 사람들의 생활 모습 변화'});
	step.push({info:iId, id:++gId, mode:mode, page:45, target:gPath+'/'+gId, icon:'본문 학습', title:'산업화의 문제'});
	step.push({info:iId, id:++gId, mode:mode, page:46, target:gPath+'/'+gId, icon:'활동', title:'산업화에 따른 사람들의 생활 모습 살펴보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:46, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:47, target:gPath+'/'+gId, icon:'', title:'생활 속 사회 이야기'});
	step.push({info:iId, id:++gId, mode:mode, page:47, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
