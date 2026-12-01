const emailValidation = {
    minimumCharacters: 8,
    minimumCharactersError: "Too Few Characters",

    checkMinimumCharacters(id){
        let input = document.querySelector(`[data-id=${id}]`);
        console.log(input.value);        
    }
}

export {emailValidation};