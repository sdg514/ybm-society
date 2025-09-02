if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-2-2', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:72, target:gPath+'/'+gId, icon:'', title:'① 국회에서는 무슨 일을 할까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:72, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:72, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:72, target:gPath+'/'+gId, icon:'본문 학습', title:'국회 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:72, target:gPath+'/'+gId, icon:'본문 학습', title:'법을 만들어요'});
	step.push({info:iId, id:++gId, mode:mode, page:73, target:gPath+'/'+gId, icon:'본문 학습', title:'예산안을 살펴요'});
	step.push({info:iId, id:++gId, mode:mode, page:73, target:gPath+'/'+gId, icon:'본문 학습', title:'행정부가 하는 일을 감시해요'});
	step.push({info:iId, id:++gId, mode:mode, page:73, target:gPath+'/'+gId, icon:'해 보기', title:'법을 만드는 일을 법원이 아닌 국회가 맡는 까닭 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:74, target:gPath+'/'+gId, icon:'활동', title:'법률 제안서 작성하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:75, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:75, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
