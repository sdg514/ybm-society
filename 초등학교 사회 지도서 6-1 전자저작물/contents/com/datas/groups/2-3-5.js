if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-3-5', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:98, target:gPath+'/'+gId, icon:'', title:'④ 미디어를 비판적으로 이용하려면 어떻게 해야 할까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:98, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:98, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:98, target:gPath+'/'+gId, icon:'본문 학습', title:'미디어를 올바르게 이용하는 태도'});
	step.push({info:iId, id:++gId, mode:mode, page:99, target:gPath+'/'+gId, icon:'본문 학습', title:'허위 조작 정보 유형별 대처 방법-신문 기사'});
	step.push({info:iId, id:++gId, mode:mode, page:99, target:gPath+'/'+gId, icon:'본문 학습', title:'허위 조작 정보 유형별 대처 방법-사회 관계망 서비스(SNS)'});
	step.push({info:iId, id:++gId, mode:mode, page:100, target:gPath+'/'+gId, icon:'활동', title:'허위 조작 정보 사례 분석하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:100, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:101, target:gPath+'/'+gId, icon:'', title:'생활 속 사회 이야기'});
	step.push({info:iId, id:++gId, mode:mode, page:101, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
