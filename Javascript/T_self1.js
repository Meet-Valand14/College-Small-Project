// T_self 1

// Task-1 :- welcome massage using alert Box
alert("Welcome To MCA Department");

// Task-2 :- Change Portal Heading after clicking text 
function changeheading()
{
    let element=document.getElementById("heading");
    element.textContent="Master of Computer Application Department";
}

// Task 3 Change Department name and show MCA Department
function showDepartment()
{
    var a = document.getElementsByClassName("department");

    a[0].innerHTML = "MCA Department";
    a[1].innerHTML = "MCA Department";
    a[2].innerHTML = "MCA Department";
}


// Task 4  change Color And Show Check Number of Skill
function showSkills()
{
    var a = document.getElementsByClassName("skills");

    a[0].innerHTML = "HTML";
    a[0].style.color = "red";

    a[1].innerHTML = "CSS";
    a[1].style.color = "blue";

    a[2].innerHTML = "JavaScript";
    a[2].style.color = "green";

    document.getElementById("skillResult").innerHTML ="Total Number of Skills = " + a.length;    // Combine both and display the result directly
}