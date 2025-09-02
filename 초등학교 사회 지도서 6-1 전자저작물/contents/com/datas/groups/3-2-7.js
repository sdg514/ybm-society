if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'3-2-7', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:150, target:gPath+'/'+gId, icon:'', title:'배운 내용 돌아보기',  sub:''});
	step.push({info:iId, id:++gId, mode:mode, page:150, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:150, target:gPath+'/'+gId, icon:'역랑 키우기', title:'공동 문제 해결을 위한 모의 정상 회의'});
	step.push({info:iId, id:++gId, mode:mode, page:151, target:gPath+'/'+gId, icon:'배운 내용 정리하기', title:'1'});
	step.push({info:iId, id:++gId, mode:mode, page:151, target:gPath+'/'+gId, icon:'배운 내용 정리하기', title:'2'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:151, target:gPath+'/'+gId, icon:'', title:'생각 쑥쑥 돌아보기'});
	step.push({info:iId, id:++gId, mode:mode, page:151, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});