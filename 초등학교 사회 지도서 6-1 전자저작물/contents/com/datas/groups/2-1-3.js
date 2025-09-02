if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-1-3', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:60, target:gPath+'/'+gId, icon:'', title:'② 선거 참여가 중요한 까닭은 무엇일까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:60, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:60, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:60, target:gPath+'/'+gId, icon:'본문 학습', title:'주권의 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:60, target:gPath+'/'+gId, icon:'본문 학습', title:'주권을 행사하는 방법'});
	step.push({info:iId, id:++gId, mode:mode, page:61, target:gPath+'/'+gId, icon:'본문 학습', title:'선거 참여의 중요성'});
	step.push({info:iId, id:++gId, mode:mode, page:61, target:gPath+'/'+gId, icon:'더 알아보기', title:'한 표 차이로 바뀌는 역사'});
	step.push({info:iId, id:++gId, mode:mode, page:61, target:gPath+'/'+gId, icon:'해 보기', title:'선거에서 자신이 투표한 의견이 결정된 적이 있었다면 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:62, target:gPath+'/'+gId, icon:'본문 학습', title:'선거 참여율을 높이기 위한 노력'});
	step.push({info:iId, id:++gId, mode:mode, page:62, target:gPath+'/'+gId, icon:'활동', title:'선거 참여율을 높이는 방법 토의해 보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:62, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:63, target:gPath+'/'+gId, icon:'', title:'생활 속 사회 이야기'});
	step.push({info:iId, id:++gId, mode:mode, page:63, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
