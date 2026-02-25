import bcrypt from 'bcrypt';

const saltRounds = 10;

export const hashPassword = async (password) => {
 return await bcrypt.hash(password,saltRounds);
};



export const comparePassword = (plain, hashed) => {
 return bcrypt.compare(plain, hashed)
}