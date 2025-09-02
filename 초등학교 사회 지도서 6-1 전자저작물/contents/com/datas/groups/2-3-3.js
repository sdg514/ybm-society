if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'2-3-3', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:92, target:gPath+'/'+gId, icon:'', title:'③ 민주주의에서 미디어의 역할은 무엇일까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:92, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:92, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:92, target:gPath+'/'+gId, icon:'본문 학습', title:'미디어의 정보 전달'});
	step.push({info:iId, id:++gId, mode:mode, page:92, target:gPath+'/'+gId, icon:'해 보기', title:'미디어를 통해 필요한 정보를 얻었던 경험 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:93, target:gPath+'/'+gId, icon:'본문 학습', title:'미디어를 통한 공유와 참여'});
	step.push({info:iId, id:++gId, mode:mode, page:94, target:gPath+'/'+gId, icon:'본문 학습', title:'미디어의 감시와 비판'});
	step.push({info:iId, id:++gId, mode:mode, page:95, target:gPath+'/'+gId, icon:'활동', title:'미디어의 영향과 역할 알아보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:95, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:95, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
