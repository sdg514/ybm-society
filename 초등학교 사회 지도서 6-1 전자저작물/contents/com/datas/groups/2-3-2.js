if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-3-2', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:90, target:gPath+'/'+gId, icon:'', title:'① 미디어란 무엇일까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:90, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:90, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:90, target:gPath+'/'+gId, icon:'본문 학습', title:'미디어의 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:90, target:gPath+'/'+gId, icon:'본문 학습', title:'미디어의 종류'});
	step.push({info:iId, id:++gId, mode:mode, page:91, target:gPath+'/'+gId, icon:'본문 학습', title:'오늘날 미디어의 특징'});
	step.push({info:iId, id:++gId, mode:mode, page:91, target:gPath+'/'+gId, icon:'해 보기', title:'사회 관계망 서비스(SNS)로 소통하면 어떤 점이 좋은지 이야기해 보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:91, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:91, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
