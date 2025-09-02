if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-2-2', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:132, target:gPath+'/'+gId, icon:'', title:'① 지구의 땅과 바다를 어떻게 나눌까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:132, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:132, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:132, target:gPath+'/'+gId, icon:'본문 학습', title:'지구의 표면'});
	step.push({info:iId, id:++gId, mode:mode, page:133, target:gPath+'/'+gId, icon:'본문 학습', title:'대륙의 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:133, target:gPath+'/'+gId, icon:'본문 학습', title:'대륙의 기준'});
	step.push({info:iId, id:++gId, mode:mode, page:133, target:gPath+'/'+gId, icon:'본문 학습', title:'대륙의 구분'});
	step.push({info:iId, id:++gId, mode:mode, page:133, target:gPath+'/'+gId, icon:'본문 학습', title:'대양의 구분'});
	step.push({info:iId, id:++gId, mode:mode, page:134, target:gPath+'/'+gId, icon:'활동', title:'지구본 모형 만들기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:134, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:135, target:gPath+'/'+gId, icon:'', title:'생활 속 사회 이야기'});
	step.push({info:iId, id:++gId, mode:mode, page:135, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
