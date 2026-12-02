const lessons={
table:`<div class="eyebrow" style="color:var(--purple)">LESSON 01</div><h2 class="lesson-title">Table of Functions</h2><p class="lead">A function is a relationship where every input (x) has exactly one output (y). A table helps us organize these values.</p>
<div class="step"><b>Step 1: Know the parts.</b><br><b>x</b> is the input or independent variable. <b>f(x)</b> or <b>y</b> is the output or dependent variable.</div>
<div class="step"><b>Step 2: Read each row.</b><br>Each row represents an ordered pair (x, y). Match the input with its output.</div>
<table><tr><th>x (input)</th><th>f(x) (output)</th><th>Ordered pair</th></tr><tr><td>1</td><td>3</td><td>(1, 3)</td></tr><tr><td>2</td><td>5</td><td>(2, 5)</td></tr><tr><td>3</td><td>7</td><td>(3, 7)</td></tr></table>
<div class="example"><h4>Example: Name the function rule</h4>Notice that when x increases by 1, the output increases by 2. The rule is <span class="math">f(x) = 2x + 1</span>.<br>Check: if x = 2, then f(2) = 2(2) + 1 = 5.</div>
<div class="step"><b>Step 3: Decide if it is a function.</b><br>If an input repeats with different outputs, it is NOT a function. Repeated inputs with the same output are okay.</div>
<div class="callout"><b>Remember:</b> One input must never point to two different outputs. A function can have different inputs that share the same output.</div>
<button class="btn" onclick="openExam()">Practice with the exam →</button>`,
evaluate:`<div class="eyebrow" style="color:var(--purple)">LESSON 02</div><h2 class="lesson-title">Evaluating Functions</h2><p class="lead">Evaluating a function means finding its output when a value is given for x.</p>
<div class="step"><b>Step 1: Read the function.</b><br>Example: <span class="math">f(x) = 3x + 4</span></div>
<div class="step"><b>Step 2: Replace x with the given value.</b><br>If asked to find f(2), replace every x with 2: <span class="math">f(2) = 3(2) + 4</span></div>
<div class="step"><b>Step 3: Follow order of operations.</b><br>Multiply first, then add: <span class="math">f(2) = 6 + 4 = 10</span></div>
<div class="example"><h4>Another example</h4>Given <span class="math">g(x) = x² − 5</span>, find g(3).<br>1. Substitute: g(3) = 3² − 5<br>2. Exponent: 9 − 5<br>3. Answer: <b>g(3) = 4</b></div>
<div class="callout"><b>Common reminder:</b> Use parentheses when substituting negative numbers. For example, if x = −2, write (−2)².</div>
<button class="btn" onclick="openExam()">Practice with the exam →</button>`,
piecewise:`<div class="eyebrow" style="color:var(--purple)">LESSON 03</div><h2 class="lesson-title">Piecewise Functions</h2><p class="lead">A piecewise function uses different rules for different parts of the domain. Always check the condition before choosing a rule.</p>
<div class="math">f(x) = { x + 2, if x &lt; 3; 2x, if x ≥ 3 }</div>
<div class="step"><b>Step 1: Look at the given input.</b><br>Suppose x = 2. Compare it with the conditions.</div>
<div class="step"><b>Step 2: Choose the matching condition.</b><br>Since 2 is less than 3, use the first rule: x + 2.</div>
<div class="step"><b>Step 3: Substitute and solve.</b><br>f(2) = 2 + 2 = <b>4</b>.</div>
<div class="example"><h4>Word problem: A simple delivery fee</h4>A delivery service charges ₱40 for distances up to 5 km, and ₱40 plus ₱8 for every kilometer beyond 5 km.<br><br>If the trip is 7 km, the extra distance is 7 − 5 = 2 km. Extra fee = 2 × ₱8 = ₱16. Total = ₱40 + ₱16 = <b>₱56</b>.</div>
<div class="step"><b>Problem-solving checklist</b><br>1. Identify the given value. 2. Read all conditions. 3. Select the matching rule. 4. Substitute. 5. State the answer with its unit, if needed.</div>
<div class="callout"><b>Remember:</b> “Less than” (&lt;) does not include the endpoint. “Less than or equal to” (≤) includes it.</div>
<button class="btn" onclick="openExam()">Practice with the exam →</button>`
};
function hideSections(){['home','lesson','exam','scores'].forEach(id=>document.getElementById(id).classList.remove('active'))}
function showHome(){hideSections();document.getElementById('home').style.display='block';document.getElementById('home').classList.add('active')}
function openLesson(key){hideSections();document.getElementById('home').style.display='none';document.getElementById('lesson').classList.add('active');document.getElementById('lessonBody').innerHTML=lessons[key];window.scrollTo(0,0)}
function openExam(){hideSections();document.getElementById('home').style.display='none';document.getElementById('exam').classList.add('active');document.getElementById('examResult').style.display='none';window.scrollTo(0,0)}
function showScores(){hideSections();document.getElementById('home').style.display='none';document.getElementById('scores').classList.add('active');renderScores();window.scrollTo(0,0)}
const qs=[
["Which statement best describes a function?",["Every input has exactly one output","Every output has one input only","Inputs must be positive","Every input has two outputs"],0,"A function assigns exactly one output to each input."],
["In a function table, what does x usually represent?",["Output","Input","Answer key","Range only"],1,"x is the input or independent variable."],
["Which is an ordered pair?",["x + y","(x, y)","x = y","[x + y]"],1,"An ordered pair is written (x, y)."],
["Does {(1,2), (2,3), (3,4)} represent a function?",["Yes","No","Only if x is negative","Cannot tell"],0,"Each input appears once, so it is a function."],
["Does {(1,2), (1,5), (3,4)} represent a function?",["Yes","No","Always","Only if outputs are positive"],1,"Input 1 has two different outputs."],
["If x values are 1, 2, 3 and y values are 4, 6, 8, what is the change in y each time x increases by 1?",["1","2","3","4"],1,"The output increases by 2 each step."],
["Which rule matches x: 1,2,3 and y: 3,5,7?",["f(x)=x+2","f(x)=2x+1","f(x)=3x","f(x)=x²"],1,"2(1)+1=3, 2(2)+1=5, and 2(3)+1=7."],
["What is the domain of a relation?",["All output values","All input values","Only zero","The rule"],1,"The domain is the set of input values."],
["What is the range of a relation?",["All output values","All input values","The x-axis","The equation sign"],0,"The range is the set of output values."],
["If an input repeats but has the same output, can the relation still be a function?",["Yes","No","Never","Only with zero"],0,"Repeated inputs are allowed if they do not produce different outputs."],
["If f(x)=x+6, find f(2).",["6","8","10","12"],1,"Substitute 2: 2+6=8."],
["If f(x)=4x, find f(3).",["7","9","12","16"],2,"4(3)=12."],
["If g(x)=x², find g(5).",["10","15","20","25"],3,"5²=25."],
["If f(x)=2x+1, find f(4).",["7","8","9","10"],2,"2(4)+1=9."],
["If h(x)=x−7, find h(10).",["2","3","7","17"],1,"10−7=3."],
["If f(x)=3x−2, find f(2).",["2","4","6","8"],1,"3(2)−2=4."],
["If g(x)=x²+1, find g(3).",["7","9","10","12"],2,"3²+1=10."],
["If f(x)=5−x, find f(−2).",["3","5","7","−7"],2,"5−(−2)=7."],
["If p(x)=2x², find p(−3).",["−18","−6","12","18"],3,"2(−3)² = 2(9) = 18."],
["If f(x)=x/2+4, find f(6).",["5","7","10","12"],1,"6/2+4=7."],
["What should you do first when evaluating f(3)?",["Square the answer","Replace x with 3","Divide by 3","Change f to x"],1,"Substitute the given value for every x."],
["If f(x)=2x+3, which expression represents f(a)?",["2+a+3","2a+3","a²+3","2(a+3)"],1,"Replace x with a: 2a+3."],
["If f(x)=x²−4, find f(−2).",["−8","−4","0","8"],2,"(−2)²−4=4−4=0."],
["If f(x)=7x, find f(0).",["0","1","7","70"],0,"7(0)=0."],
["If f(x)=x+9 and f(x)=14, what is x?",["3","4","5","6"],2,"x+9=14, so x=5."],
["What is a piecewise function?",["A function with one rule only","A function with different rules for different conditions","A function without inputs","A table with no outputs"],1,"Different rules apply to different parts of the domain."],
["For f(x)=x+1 if x<4, and f(x)=2x if x≥4, which rule is used when x=2?",["x+1","2x","Both","Neither"],0,"2<4, so use x+1."],
["Using the same piecewise function, find f(5).",["3","5","6","10"],3,"5≥4, so use 2x: 2(5)=10."],
["In a condition x≥3, is x=3 included?",["Yes","No","Only if x>3","Cannot tell"],0,"The symbol ≥ includes 3."],
["Which symbol means 'less than or equal to'?",["<",">","≤","≠"],2,"≤ means less than or equal to."],
["A fare is ₱15 for the first 2 km, then ₱5 per extra km. What is the fare for 4 km?",["₱20","₱25","₱30","₱35"],2,"Extra distance is 2 km: 15 + 2(5) = ₱25."],
["A shop charges ₱10 for a bag if the purchase is below ₱500, and free if it is ₱500 or more. What is the bag fee for ₱650 purchase?",["₱0","₱10","₱50","₱650"],0,"₱650 is at least ₱500, so the bag is free."],
["A parking lot charges ₱20 for the first hour and ₱10 for each additional hour. What is the cost for 3 hours?",["₱30","₱40","₱50","₱60"],2,"First hour ₱20 plus 2 extra hours × ₱10 = ₱40."],
["If x=6 and the rule applies only when x>6, does that rule apply?",["Yes","No","Always","Only for x=0"],1,"6 is not greater than 6."],
["What is the best first step in a piecewise word problem?",["Guess the answer","Find the condition that matches the given value","Add all rules","Ignore the units"],1,"Match the given value to the correct condition first."]
];
let answers={};
function renderQuestions(){let host=document.getElementById('questions');host.innerHTML='';answers={};qs.forEach((q,i)=>{let d=document.createElement('div');d.className='question';d.id='q'+i;d.innerHTML=`<h4>${i+1}. ${q[0]}</h4><div class="choices">${q[1].map((c,j)=>`<button class="choice" id="q${i}c${j}" onclick="pick(${i},${j})">${String.fromCharCode(65+j)}. ${c}</button>`).join('')}</div><div class="feedback" id="f${i}"></div>`;host.appendChild(d)});updateProgress()}
function pick(i,j){answers[i]=j;qs[i][1].forEach((_,k)=>document.getElementById(`q${i}c${k}`).classList.toggle('selected',k===j));updateProgress()}
function updateProgress(){let n=Object.keys(answers).length;document.getElementById('examProgress').style.width=(n/35*100)+'%'}
function submitExam(){let count=0;qs.forEach((q,i)=>{let chosen=answers[i];if(chosen===q[2])count++;q[1].forEach((_,j)=>{let b=document.getElementById(`q${i}c${j}`);b.disabled=true;b.classList.remove('selected');if(j===q[2])b.classList.add('correct');else if(j===chosen)b.classList.add('wrong')});document.getElementById('f'+i).textContent=(chosen===undefined?'Not answered. ':'')+'Correct answer: '+String.fromCharCode(65+q[2])+'. '+q[3]});let pct=Math.round(count/35*100);let record={score:count,total:35,pct,date:new Date().toLocaleString()};let hist=JSON.parse(localStorage.getItem('poamathScores')||'[]');hist.unshift(record);localStorage.setItem('poamathScores',JSON.stringify(hist.slice(0,10)));let r=document.getElementById('examResult');r.style.display='block';r.innerHTML=`<div class="eyebrow" style="color:var(--purple)">EXAM COMPLETED</div><strong>${count}/35</strong><h3>${pct}% score</h3><p>${pct>=90?'Excellent work! Keep it up.':pct>=75?'Good job! Review the explanations to improve.':pct>=50?'You are making progress. Review the lessons and try again.':'Keep practicing. Learning takes time, one step at a time!'}</p><button class="btn" onclick="showScores()">View score history</button> <button class="btn outline" onclick="resetExam()">Try again</button>`;r.scrollIntoView({behavior:'smooth'})}
function resetExam(){renderQuestions();document.getElementById('examResult').style.display='none';window.scrollTo(0,0)}
function renderScores(){let hist=JSON.parse(localStorage.getItem('poamathScores')||'[]');let el=document.getElementById('scoreHistory');if(!hist.length){el.innerHTML='<p class="muted">No exam scores yet. Take the 35-item exam to get started!</p>';return}el.innerHTML=hist.map((s,i)=>`<div class="question"><b>Attempt ${hist.length-i}</b><div class="score-list"><div><b>${s.score}/35</b><small>Correct</small></div><div><b>${s.pct}%</b><small>Percentage</small></div><div><b>${s.date}</b><small>Date taken</small></div></div></div>`).join('')}
renderQuestions();showHome();
