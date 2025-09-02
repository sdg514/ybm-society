if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'1-1-3', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:16, target:gPath+'/'+gId, icon:'', title:'② 분단과 관련된 장소를 평화의 장소로 만들기 위해 어떤 노력을 하고 있을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:16, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:16, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:16, target:gPath+'/'+gId, icon:'본문 학습', title:'판문점'});
	step.push({info:iId, id:++gId, mode:mode, page:17, target:gPath+'/'+gId, icon:'본문 학습', title:'임진각'});
	step.push({info:iId, id:++gId, mode:mode, page:18, target:gPath+'/'+gId, icon:'본문 학습', title:'금강산 관광 사업'});
	step.push({info:iId, id:++gId, mode:mode, page:18, target:gPath+'/'+gId, icon:'본문 학습', title:'개성 공단 운영'});
	step.push({info:iId, id:++gId, mode:mode, page:19, target:gPath+'/'+gId, icon:'활동', title:'평화와 공존의 장소, 비무장 지대 알아보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:19, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:19, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
