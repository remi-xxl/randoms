export const createValidationSchema = {
    username: {
        isLength: {
            option: {
                min: 5,
                max: 32,
            },
            errormessage: "must be 3 not longer like 32"
        },
        notEmpty:{
            errormessage:"Username cannot be empty"
        },
        isString: {
            errormessage: " Username must be string"
        },
    },
    displayName: {
        notEmpty: true
    },
    password: {
        notEmpty: true
}
};