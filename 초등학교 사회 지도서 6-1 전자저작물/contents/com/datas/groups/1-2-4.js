if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'1-2-4', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:40, target:gPath+'/'+gId, icon:'', title:'③ 우리나라의 산업화는 어떻게 이루어졌을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:40, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:40, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:40, target:gPath+'/'+gId, icon:'본문 학습', title:'6∙25 직후 우리나라의 모습'});
	step.push({info:iId, id:++gId, mode:mode, page:40, target:gPath+'/'+gId, icon:'해 보기', title:'농업에서 공업으로 중심 산업이 변화하면 사람들의 생활 모습이 어떻게 달라질지 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:41, target:gPath+'/'+gId, icon:'본문 학습', title:'1960년대 경공업의 성장'});
	step.push({info:iId, id:++gId, mode:mode, page:42, target:gPath+'/'+gId, icon:'본문 학습', title:'1970~1980년대 중화학 공업의 성장'});
	step.push({info:iId, id:++gId, mode:mode, page:43, target:gPath+'/'+gId, icon:'본문 학습', title:'1990년대 이후 정보 통신 산업의 발전'});
	step.push({info:iId, id:++gId, mode:mode, page:43, target:gPath+'/'+gId, icon:'본문 학습', title:'1990년대 이후 첨단 산업의 발전'});
	step.push({info:iId, id:++gId, mode:mode, page:43, target:gPath+'/'+gId, icon:'본문 학습', title:'1990년대 이후 서비스 산업의 발전'});
	step.push({info:iId, id:++gId, mode:mode, page:43, target:gPath+'/'+gId, icon:'해 보기', title:'첨단 산업이 계속 발달하면 우리 생활은 어떻게 달라질지 이야기해 보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:43, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:43, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
