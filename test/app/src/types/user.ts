export const createUser = (data: any) => {
    return {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        birthDate: `${data.day}${data.month}/${data.year}`,
        gender: data.gender,
        createAt: new Date().toISOString(),
    }


}