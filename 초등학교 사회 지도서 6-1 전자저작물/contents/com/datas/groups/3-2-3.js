if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-2-3', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:136, target:gPath+'/'+gId, icon:'', title:'② 아시아와 유럽에는 어떤 국가가 있을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:136, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:136, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:136, target:gPath+'/'+gId, icon:'본문 학습', title:'아시아의 위치'});
	step.push({info:iId, id:++gId, mode:mode, page:136, target:gPath+'/'+gId, icon:'본문 학습', title:'아시아의 특징'});
	step.push({info:iId, id:++gId, mode:mode, page:136, target:gPath+'/'+gId, icon:'본문 학습', title:'아시아의 지도'});
	step.push({info:iId, id:++gId, mode:mode, page:136, target:gPath+'/'+gId, icon:'해 보기', title:'바다와 접하지 않은 아시아의 국가 찾아보기'});

	step.push({info:iId, id:++gId, mode:mode, page:137, target:gPath+'/'+gId, icon:'본문 학습', title:'유럽의 위치'});
	step.push({info:iId, id:++gId, mode:mode, page:137, target:gPath+'/'+gId, icon:'본문 학습', title:'유럽의 특징'});
	step.push({info:iId, id:++gId, mode:mode, page:137, target:gPath+'/'+gId, icon:'본문 학습', title:'유라시아의 뜻'});
	step.push({info:iId, id:++gId, mode:mode, page:137, target:gPath+'/'+gId, icon:'본문 학습', title:'유럽의 지도'});
	step.push({info:iId, id:++gId, mode:mode, page:138, target:gPath+'/'+gId, icon:'본문 학습', title:'아시아와 유럽의 국가들'});
	step.push({info:iId, id:++gId, mode:mode, page:139, target:gPath+'/'+gId, icon:'활동', title:'나라 카드 놀이 하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:139, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:139, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
