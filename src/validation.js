
const validationObject = {

    validate(id){
        const input = document.querySelector(`[data-id=${id}]`);
        const span = document.querySelector(`[data-id=${id}]` + " + span");
        if (id === "email-input"){
            if(!this.checkMinimumCharacters(input, span)) return;
            if(!this.checkEmailAtSign(input, span)) return;
            
        } else if (id === "password-input" || id === "confirm-password-input"){
            if(!this.checkMinimumCharacters(input, span));
            if(!this.hasSpecialCharacter(input, span));
        }
    },

    checkEmailAtSign(input, span){
        const atSign = "@";
        if(input.value.search(atSign) === -1){
            const mustContainAtSignError = "Must contain '@' sign";
            span.textContent = mustContainAtSignError;
            return false;
        } else {
            return true;
        }
    },

    checkMinimumCharacters(input, span){
        input.setCustomValidity("");
        if (!input.validity.tooShort){
            span.textContent = "";
            return true;
        }

        if (input.validity.tooShort){
            const tooShortError =  `Needs to be ${input.minLength} characters`;
            span.textContent = tooShortError;
            return false;
        }
    },

    hasSpecialCharacter(input, span){
        const regex = /[!@#$%^&*]/;
        input.setCustomValidity("");
        if (input.value.match(regex) != null){
            span.textContent = "";
            return true;
        } else {
            const needSpecialCharacterError = "Please use !,@,#,$,%,^,&,* in password";
            span.textContent = needSpecialCharacterError;
            return false;
        } 
    },

}

export {validationObject};