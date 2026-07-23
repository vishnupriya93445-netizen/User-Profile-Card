async function generateProfile(){

    const name=document.getElementById("name").value;
    const bio=document.getElementById("bio").value;
    const skills=document.getElementById("skills").value;
    const social=document.getElementById("social").value;

    const response=await fetch("/profile",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            name,bio,skills,social
        })
    });

    const data=await response.json();

    document.getElementById("profileCard").innerHTML=`
        <div class="card">
            <h2>${data.name}</h2>
            <p><strong>Bio:</strong> ${data.bio}</p>
            <p><strong>Skills:</strong> ${data.skills}</p>
            <p><strong>Social:</strong> <a href="${data.social}" target="_blank">${data.social}</a></p>
        </div>
    `;
}