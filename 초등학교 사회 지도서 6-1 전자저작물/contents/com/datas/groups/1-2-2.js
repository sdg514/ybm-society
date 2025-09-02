if(typeof DATAS == 'undefined') DATAS={}; 
DATAS.group={path:'1-2-2', info:{}, step:[]}; 

var info=DATAS.group.info;
var step=DATAS.group.step; 
var gPath=DATAS.group.path;
 
var iId=0,gId=0,mode;

/*===============
 * 단원 리스트
 ================*/
mode='step';
info[++iId]={title:'도입'};
	step.push({info:iId, id:++gId, mode:mode, page:30, target:gPath+'/'+gId, icon:'', title:'① 시민들은 민주화를 위해 어떤 노력을 했을까요?'});
	step.push({info:iId, id:++gId, mode:mode, page:30, target:gPath+'/'+gId, icon:'생각 열기', title:'차시 도입 질문 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:30, target:gPath+'/'+gId, icon:'학습 목표', title:'학습 목표 확인하기'});
	
info[++iId]={title:'전개'};
	step.push({info:iId, id:++gId, mode:mode, page:30, target:gPath+'/'+gId, icon:'본문 학습', title:'3∙15 부정 선거'});
	step.push({info:iId, id:++gId, mode:mode, page:30, target:gPath+'/'+gId, icon:'본문 학습', title:'4∙19 혁명'});
	step.push({info:iId, id:++gId, mode:mode, page:31, target:gPath+'/'+gId, icon:'해 보기', title:'대한민국 헌법 전문에서 4∙19 혁명의 내용을 찾아보기'});
	step.push({info:iId, id:++gId, mode:mode, page:32, target:gPath+'/'+gId, icon:'본문 학습', title:'5∙18 민주화 운동'});
	step.push({info:iId, id:++gId, mode:mode, page:33, target:gPath+'/'+gId, icon:'해 보기', title:'사진을 보고 5∙18 민주화 운동 당시 광주 시민들은 어떤 노력을 했는지 이야기해 보기'});
	step.push({info:iId, id:++gId, mode:mode, page:34, target:gPath+'/'+gId, icon:'본문 학습', title:'6월 민주 항쟁'});
	step.push({info:iId, id:++gId, mode:mode, page:35, target:gPath+'/'+gId, icon:'본문 학습', title:'6∙29 민주화 선언'});
	step.push({info:iId, id:++gId, mode:mode, page:35, target:gPath+'/'+gId, icon:'활동', title:'4∙19 혁명, 5∙18 민주화 운동, 6월 민주 항쟁에 참여한 사람들과 가상 인터뷰를 해 보기'});
	
info[++iId]={title:'정리'};
	step.push({info:iId, id:++gId, mode:mode, page:35, target:gPath+'/'+gId, icon:'', title:'스스로 확인하기'});
	step.push({info:iId, id:++gId, mode:mode, page:35, target:gPath+'/'+gId, icon:'', title:'다음 차시 예고하기'});
