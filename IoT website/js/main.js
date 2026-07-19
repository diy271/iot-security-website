function checkScore()
{
 let score = 0;
 if(document.getElementById("q1").checked)
  score++;
 if(document.getElementById("q2").checked)
  score++;
 if(document.getElementById("q3").checked)
  score++;

let result="";

if(score===3)
    {
      result="Excellent Security Awareness";
    }

else if(score===2)
    {
      result="Good Security Awareness";
    }

else
    {
     result="High Risk - Improve Your Security";
    }
    
document.getElementById("result").innerHTML=
result+" ("+score+"/3)";
}