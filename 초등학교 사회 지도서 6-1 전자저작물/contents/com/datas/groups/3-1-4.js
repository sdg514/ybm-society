if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-1-4', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:122, target:gPath+'/'+gId, icon:'', title:'③ 우리나라의 위치를 표현해 볼까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:122, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:122, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:122, target:gPath+'/'+gId, icon:'본문 학습', title:'우리나라의 위치'});
	step.push({info:iId, id:++gId, mode:mode, page:123, target:gPath+'/'+gId, icon:'본문 학습', title:'우리나라의 위도와 경도'});
	step.push({info:iId, id:++gId, mode:mode, page:123, target:gPath+'/'+gId, icon:'본문 학습', title:'위도와 경도를 읽는 방법'});
	step.push({info:iId, id:++gId, mode:mode, page:123, target:gPath+'/'+gId, icon:'더 알아보기', title:'거꾸로 보는 우리나라의 위치'});
	step.push({info:iId, id:++gId, mode:mode, page:124, target:gPath+'/'+gId, icon:'본문 학습', title:'우리나라와 비슷한 위도와 경도에 있는 국가'});
	step.push({info:iId, id:++gId, mode:mode, page:124, target:gPath+'/'+gId, icon:'해 보기', title:'우리나라와 비슷한 위도에 있는 국가들 찾아보기'});
	step.push({info:iId, id:++gId, mode:mode, page:125, target:gPath+'/'+gId, icon:'활동', title:'우리나라의 위치 소개하기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:125, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:125, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
