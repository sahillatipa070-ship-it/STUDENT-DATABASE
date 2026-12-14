(function(){
  var KEY="student-records-v1", students=[], editId=null, delId=null, sortK="roll", sortDir=1;
  var $=function(id){return document.getElementById(id)};

  var seed=[
    {id:1,roll:"CS101",name:"Aarav Deshmukh",course:"Computer Science",year:"2",gpa:8.7,dob:"2005-03-14",email:"aarav.d@example.com",phone:"9876500011"},
    {id:2,roll:"CS102",name:"Priya Kulkarni",course:"Computer Science",year:"3",gpa:9.2,dob:"2004-07-02",email:"priya.k@example.com",phone:"9876500012"},
    {id:3,roll:"ME201",name:"Rohan Patil",course:"Mechanical Engineering",year:"1",gpa:7.1,dob:"2006-01-21",email:"rohan.p@example.com",phone:"9876500013"},
    {id:4,roll:"EC301",name:"Sneha Joshi",course:"Electronics",year:"4",gpa:8.1,dob:"2003-11-09",email:"sneha.j@example.com",phone:"9876500014"},
    {id:5,roll:"CM401",name:"Imran Shaikh",course:"Commerce",year:"2",gpa:6.4,dob:"2005-05-30",email:"imran.s@example.com",phone:"9876500015"}
  ];

  function load(){
    try{var r=localStorage.getItem(KEY); if(r){students=JSON.parse(r);return;}}catch(e){}
    students=seed.slice();
  }
  function save(){try{localStorage.setItem(KEY,JSON.stringify(students));}catch(e){}}

  function gradeOf(g){return g>=9?"A+":g>=8?"A":g>=7?"B":g>=6?"C":g>=5?"D":"F";}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]});}

  function courseOptions(){
    var cs=[],i;
    for(i=0;i<students.length;i++) if(cs.indexOf(students[i].course)<0) cs.push(students[i].course);
    cs.sort();
    var cur=$("fCourse").value;
    $("fCourse").innerHTML='<option value="">All courses</option>'+cs.map(function(c){return '<option>'+esc(c)+'</option>'}).join("");
    $("fCourse").value=cs.indexOf(cur)>=0?cur:"";
  }

  function render(){
    var q=$("q").value.trim().toLowerCase(), c=$("fCourse").value, y=$("fYear").value;
    var list=students.filter(function(s){
      return (!c||s.course===c)&&(!y||s.year===y)&&
        (!q||(s.name+" "+s.roll+" "+s.email).toLowerCase().indexOf(q)>=0);
    });
    list.sort(function(a,b){
      var A=sortK==="grade"?a.gpa:a[sortK], B=sortK==="grade"?b.gpa:b[sortK];
      if(sortK==="gpa"||sortK==="grade"){A=+A;B=+B;}
      return (A>B?1:A<B?-1:0)*sortDir;
    });
    $("rows").innerHTML=list.map(function(s){
      return '<tr><td>'+esc(s.roll)+'</td><td>'+esc(s.name)+'</td><td>'+esc(s.course)+'</td><td>'+esc(s.year)+
        '</td><td>'+Number(s.gpa).toFixed(2)+'</td><td><span class="grade">'+gradeOf(s.gpa)+'</span></td>'+
        '<td class="act"><button class="small" data-e="'+s.id+'">Edit</button><button class="small danger" data-d="'+s.id+'">Delete</button></td></tr>';
    }).join("");
    $("empty").hidden=list.length>0;
    var avg=students.length?(students.reduce(function(t,s){return t+Number(s.gpa)},0)/students.length):0;
    var top=students.slice().sort(function(a,b){return b.gpa-a.gpa})[0];
    $("stats").innerHTML=
      '<div class="stat"><b>'+students.length+'</b><span>Students enrolled</span></div>'+
      '<div class="stat"><b>'+avg.toFixed(2)+'</b><span>Average GPA</span></div>'+
      '<div class="stat"><b>'+(top?esc(top.name.split(" ")[0]):"–")+'</b><span>Highest GPA'+(top?' ('+Number(top.gpa).toFixed(2)+')':'')+'</span></div>'+
      '<div class="stat"><b>'+list.length+'</b><span>Shown with current filters</span></div>';
  }

  function openForm(s){
    editId=s?s.id:null;
    $("dlgTitle").textContent=s?"Edit student":"Add student";
    $("fRoll").value=s?s.roll:""; $("fName").value=s?s.name:"";
    $("fCourseSel").value=s?s.course:"Computer Science"; $("fYearSel").value=s?s.year:"1";
    $("fGpa").value=s?s.gpa:""; $("fDob").value=s?s.dob:"";
    $("fEmail").value=s?s.email:""; $("fPhone").value=s?s.phone:"";
    $("err").textContent="";
    $("dlg").showModal(); $("fRoll").focus();
  }

  $("addBtn").onclick=function(){openForm(null)};
  $("cancel").onclick=function(){$("dlg").close()};
  $("form").onsubmit=function(ev){
    ev.preventDefault();
    var roll=$("fRoll").value.trim(), name=$("fName").value.trim(), gpa=parseFloat($("fGpa").value), email=$("fEmail").value.trim();
    if(!roll||!name){$("err").textContent="Enter a roll number and a name.";return;}
    if(isNaN(gpa)||gpa<0||gpa>10){$("err").textContent="Enter a GPA between 0 and 10.";return;}
    if(email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){$("err").textContent="Enter an email like name@school.edu.";return;}
    var dup=students.some(function(s){return s.roll.toLowerCase()===roll.toLowerCase()&&s.id!==editId});
    if(dup){$("err").textContent="Roll number "+roll+" is already in use.";return;}
    var rec={id:editId||Date.now(),roll:roll,name:name,course:$("fCourseSel").value,year:$("fYearSel").value,
      gpa:gpa,dob:$("fDob").value,email:email,phone:$("fPhone").value.trim()};
    if(editId){students=students.map(function(s){return s.id===editId?rec:s});}
    else students.push(rec);
    save(); $("dlg").close(); courseOptions(); render();
  };

  $("rows").onclick=function(ev){
    var t=ev.target, e=t.getAttribute("data-e"), d=t.getAttribute("data-d"), s;
    if(e){s=students.filter(function(x){return String(x.id)===e})[0]; if(s)openForm(s);}
    if(d){s=students.filter(function(x){return String(x.id)===d})[0];
      if(s){delId=s.id;$("cText").textContent=s.name+" ("+s.roll+") will be removed from the records.";$("confirm").showModal();}}
  };
  $("cNo").onclick=function(){$("confirm").close()};
  $("cYes").onclick=function(){
    students=students.filter(function(s){return s.id!==delId});
    save();$("confirm").close();courseOptions();render();
  };

  var ths=document.querySelectorAll("th[data-k]");
  for(var i=0;i<ths.length;i++) ths[i].onclick=function(){
    var k=this.getAttribute("data-k");
    if(sortK===k) sortDir=-sortDir; else {sortK=k;sortDir=1;}
    render();
  };
  $("q").oninput=render; $("fCourse").onchange=render; $("fYear").onchange=render;

  load(); courseOptions(); render();
})();
