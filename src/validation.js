
const validationObject = {

    validate(id){
        const input = document.querySelector(`[data-id=${id}]`);
        const span = document.querySelector(`[data-id=${id}]` + " + span");
        if (id === "email-input"){
            if(!this.checkMinimumCharacters(input, span)) return;
            if(!this.checkEmailAtSign(input, span)) return;
            
        } else if (id === "password-input" || id === "confirm-password-input"){
            if(!this.checkMinimumCharacters(input, span)) return;
            if(!this.hasSpecialCharacter(input, span)) return;
        }
    },

    checkInputLength(input, span){
        if(input.value.length === 0){
            input.setCustomValidity("");
            span.textContent = "";
            return true;
        }
        return false;
    },

    checkEmailAtSign(input, span){
        const atSign = "@";
        if(input.value.search(atSign) === -1){
            if(this.checkInputLength(input, span)) return;
            const mustContainAtSignError = "Must contain '@' sign";
            input.setCustomValidity(mustContainAtSignError);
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
            if(this.checkInputLength(input, span)) return;
            const tooShortError =  `Needs to be ${input.minLength} characters`;
            input.setCustomValidity(tooShortError);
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
            if(this.checkInputLength(input, span)) return;
            const needSpecialCharacterError = "Please use !,@,#,$,%,^,&,* in password";
            input.setCustomValidity(needSpecialCharacterError);
            span.textContent = needSpecialCharacterError;
            return false;
        }
    },

}

export {validationObject};