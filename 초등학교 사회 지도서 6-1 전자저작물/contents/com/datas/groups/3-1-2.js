if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-1-2', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:112, target:gPath+'/'+gId, icon:'', title:'① 공간 자료에는 무엇이 있을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:112, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:112, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:112, target:gPath+'/'+gId, icon:'본문 학습', title:'공간 자료'});
	step.push({info:iId, id:++gId, mode:mode, page:112, target:gPath+'/'+gId, icon:'본문 학습', title:'지구본'});
	step.push({info:iId, id:++gId, mode:mode, page:113, target:gPath+'/'+gId, icon:'본문 학습', title:'세계 지도'});
	step.push({info:iId, id:++gId, mode:mode, page:114, target:gPath+'/'+gId, icon:'본문 학습', title:'디지털 영상 지도'});
	step.push({info:iId, id:++gId, mode:mode, page:115, target:gPath+'/'+gId, icon:'해 보기', title:'디지털 영상 지도로 세계의 다양한 장소 둘러보기'});
	step.push({info:iId, id:++gId, mode:mode, page:116, target:gPath+'/'+gId, icon:'활동', title:'공간 자료의 특징 알아보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:116, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:117, target:gPath+'/'+gId, icon:'', title:'생활 속 사회 이야기'});
	step.push({info:iId, id:++gId, mode:mode, page:117, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
