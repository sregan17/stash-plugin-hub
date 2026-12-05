(function(){
'use strict';
function start(attempt){
 var api=window.PluginApi;
 if(!api||!api.React||!api.register){if((attempt||0)<50)setTimeout(function(){start((attempt||0)+1);},200);return;}
 var R=api.React,h=R.createElement,Router=api.libraries.ReactRouterDOM,B=api.libraries.Bootstrap;
 var ROUTE='/plugins/stash-plugin-hub/dashboard';
 var tools=[
  {title:'Performer Tools',text:'Create performers from folders and add verified metadata URLs.',to:'/plugins/stash-plugin-hub',state:'Available'},
  {title:'Audit Tools',text:'Metadata completeness, duplicate, URL and external-ID audits.',to:'/plugins/stash-plugin-hub/tools',state:'Available'},
  {title:'Face To Cover',text:'Preview, apply and undo face-selected folder covers.',to:'/plugins/stash-plugin-hub/face-to-cover',state:'Available'},
  {title:'Dependencies & Health',text:'Dependency installation and repair controls are being added.',state:'Planned'},
  {title:'Folder Merge',text:'Filesystem and performer merge workflow.',state:'Planned'},
  {title:'KEEPER',text:'Folder and media comparison workflow.',state:'Planned'},
  {title:'Format Converter',text:'FFmpeg conversion with hardware acceleration.',state:'Planned'}
 ];
 function Dashboard(){return h('main',{className:'sph-page sph-dashboard'},
  h('div',{className:'sph-header'},h('div',null,h('h2',{className:'sph-title'},'Stash Plugin Hub'),h('div',{className:'sph-muted'},'Version 7 unified control centre'))),
  h('section',{className:'sph-dashboard-grid'},tools.map(function(x){return h('article',{className:'sph-card sph-dashboard-card',key:x.title},h('div',{className:'sph-dashboard-card-head'},h('h3',null,x.title),h('span',{className:x.state==='Available'?'sph-badge sph-ok':'sph-badge sph-warn'},x.state)),h('p',{className:'sph-muted'},x.text),x.to?h(Router.NavLink,{to:x.to},h(B.Button,{variant:'primary'},'OPEN')):h(B.Button,{disabled:true,variant:'secondary'},'COMING SOON'));})),
  h('section',{className:'sph-card'},h('strong',null,'Build status'),h('p',{className:'sph-muted'},'This is the V7 user-test build. Existing working tools are retained while remaining modules are implemented.'))
 );}
 api.register.route(ROUTE,Dashboard);
 api.patch.before('MainNavBar.UtilityItems',function(props){return[{children:h(R.Fragment,null,props.children,h(Router.NavLink,{className:'nav-utility sph-dashboard-entry',exact:true,to:ROUTE,title:'Stash Plugin Hub V7'},h(B.Button,{className:'minimal d-flex align-items-center h-100',title:'Stash Plugin Hub V7','aria-label':'Open Stash Plugin Hub V7'},'🔌')))}];});
}
start(0);
})();
