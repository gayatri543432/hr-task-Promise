const cl=console.log
const spinner=document.getElementById('spinner')


function hrCall(){
    spinner.classList.remove('d-none')
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success=Math.random()>.5
            if(success){
                let res='The Candidate is selected for first Round!!'
                resolve(res)
            }else{
                let err='Candidate profile is not match..'
                reject(err)
            }
        },900)
    })
}

function firstTech(){
    spinner.classList.remove('d-none')

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success=Math.random()>.5;
            if(success){
                let res='The Candidate is Selected for Second Round!!'
                resolve(res)
            }else{
                let err="Candidate is not good in basics.."
                reject(err)
            }
        },700)
    })
}

function SecondTech(){
    spinner.classList.remove('d-none')

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success=Math.random()>.5
            if(success){
                let res='The candidate is selected for Final Round!!'
                resolve(res)
            }else{
                let err='The candidate is not good in programming!!'
                reject(err)
            }
        },500)
    })
}

function finalRound(){
    spinner.classList.remove('d-none')

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success =Math.random()>.5
            if(success){
                let res='Congratulations!. You are selected in the company!!'
                resolve(res)
            }else{
                let err='you are rejected in final round!!'
                reject(err)
            }
        },300)
    })
}
hrCall()
    .then((res)=>{
        cl(res)
        return firstTech()
    })
    .then((res)=>{
        cl(res)
        return SecondTech()
    })
    .then((res)=>{
        cl(res)
        return finalRound()
    })
    .then((res)=>{
        cl(res)
    })
    .catch((err)=>{
        cl(err)
        Swal.fire({
            title:err,
            icon:'error',
            timer:3000
        })
    })
    .finally(()=>{
    spinner.classList.add('d-none')

    }
    )