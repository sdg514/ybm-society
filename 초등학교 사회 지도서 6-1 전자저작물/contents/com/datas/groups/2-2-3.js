if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-2-3', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:76, target:gPath+'/'+gId, icon:'', title:'② 행정부에서는 무슨 일을 할까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:76, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:76, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:76, target:gPath+'/'+gId, icon:'본문 학습', title:'행정부 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:76, target:gPath+'/'+gId, icon:'본문 학습', title:'국무 회의 모습'});
	step.push({info:iId, id:++gId, mode:mode, page:77, target:gPath+'/'+gId, icon:'본문 학습', title:'행정부의 구성'});
	step.push({info:iId, id:++gId, mode:mode, page:78, target:gPath+'/'+gId, icon:'해 보기', title:'행정 각부에서 하는 일을 살펴보고, 빈칸에 알맞은 내용 붙이기'});
	step.push({info:iId, id:++gId, mode:mode, page:79, target:gPath+'/'+gId, icon:'활동', title:'행정부가 하는 일 조사하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:79, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:79, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
