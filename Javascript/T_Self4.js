let marks=[40,50,87,66,90];
let total=0;
let highest=marks[0];
let lowest=marks[0];
let statuss="Pass";

for(let i=0;i<marks.length;i++)
{
    total=total+marks[i];

    if(marks[i]>highest)
    {
        highest=marks[i];
    }
    if(marks[i]<lowest)
    {
        lowest=marks[i];
    }
}
let avg=total/marks.length;

for(let i=0;i<marks.length;i++)
{
    if(marks[i]<=40)
    {
        statuss="Fail";
    }
}
document.getElementById("result").innerHTML="Marks: " +marks+ "<br>" + "Highest Marks: " +highest+ "<br>" + "lowest Marks: " +lowest+ "<br>" + "Total Marks is: " +total+ "<br>" + "Average: " +avg+ "<br>" + "Status: " +statuss+ "<br>"
// let marks=[78,50,87,66,90];

// let total=0;
// let max=marks[0];
// let min=marks[0];

// for(let i=0;i<marks.length;i++)
// {
//     total=total+marks[i];

//     if(marks[i]>max)
//     {
//         max=marks[i];
//     }

//     if(marks[i]<min)
//     {
//         min=marks[i];
//     }
// }

// let avg=total/marks.length;

// let result="Pass";

// for(let i=0;i<marks.length;i++)
// {
//     if(marks[i]<=40)
//     {
//         result="Fail";
//         break;
//     } 
// }

// document.getElementById("result").innerHTML ="Marks = " + marks + "<br>" +
//         "Highest = " + max + "<br>" +
//         "Lowest = " + min + "<br>" +
//         "Total = " + total + "<br>" +
//         "Average = " + avg + "<br>" +
//          "Status = " + result;