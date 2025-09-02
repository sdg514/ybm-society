if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-1-2', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:58, target:gPath+'/'+gId, icon:'', title:'① 민주주의에서 선거란 무엇일까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:58, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:58, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:58, target:gPath+'/'+gId, icon:'본문 학습', title:'민주주의 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:59, target:gPath+'/'+gId, icon:'본문 학습', title:'선거의 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:58, target:gPath+'/'+gId, icon:'본문 학습', title:'과거와 오늘날의 민주주의'});
	step.push({info:iId, id:++gId, mode:mode, page:59, target:gPath+'/'+gId, icon:'본문 학습', title:'선거의 기본 원칙'});
	step.push({info:iId, id:++gId, mode:mode, page:59, target:gPath+'/'+gId, icon:'해 보기', title:'빈칸에 들어갈 알맞은 말 써보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:59, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:59, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
