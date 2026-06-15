try{
    let idade = -5
    if (idade < 0){
        throw new Error("Idade inválida.")
    }
    console.log("Idade cadastrada.")
}
catch(erro){
    console.log(erro.message)
}