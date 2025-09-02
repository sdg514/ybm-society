if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-2-4', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:80, target:gPath+'/'+gId, icon:'', title:'③ 법원에서는 무슨 일을 할까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:80, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:80, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:80, target:gPath+'/'+gId, icon:'본문 학습', title:'법원 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:80, target:gPath+'/'+gId, icon:'본문 학습', title:'법원에서 이루어지는 재판'});
	step.push({info:iId, id:++gId, mode:mode, page:81, target:gPath+'/'+gId, icon:'본문 학습', title:'공정한 재판을 위한 제도'});
	step.push({info:iId, id:++gId, mode:mode, page:81, target:gPath+'/'+gId, icon:'더 알아보기', title:'헌법재판소'});
	step.push({info:iId, id:++gId, mode:mode, page:82, target:gPath+'/'+gId, icon:'활동', title:'혹부리 영감 이야기로 모의재판 하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:83, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:83, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
