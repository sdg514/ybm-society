if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-1-4', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:64, target:gPath+'/'+gId, icon:'', title:'③ 선거에 참여하는 바람직한 태도는 무엇일까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:64, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:64, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:64, target:gPath+'/'+gId, icon:'본문 학습', title:'공약 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:64, target:gPath+'/'+gId, icon:'본문 학습', title:'시민의 자세'});
	step.push({info:iId, id:++gId, mode:mode, page:64, target:gPath+'/'+gId, icon:'본문 학습', title:'학생회장 선거 후보자 공약'});
	step.push({info:iId, id:++gId, mode:mode, page:64, target:gPath+'/'+gId, icon:'해 보기', title:'그림에서 누구의 공약을 선택할지 생각해 보고, 그 까닭을 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:65, target:gPath+'/'+gId, icon:'본문 학습', title:'후보자의 자세'});
	step.push({info:iId, id:++gId, mode:mode, page:65, target:gPath+'/'+gId, icon:'더 알아보기', title:'공약을 잘 살펴보자'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:65, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:65, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
