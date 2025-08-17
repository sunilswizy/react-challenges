import { useState } from "react"

const InitialFormState = {
    username: '',
    password: '',
    confirmPassword: ''
};

const ApplicationForm = () => {
    const [userData, setUserData] = useState(InitialFormState);

    const [error, setError] = useState({ type: '', msg: '' })
     
    const handleOnChange = (e) => {
        const { value, name } = e.target;
        setUserData({
            ...userData,
            [name]: value
        })
    };

    const handleSubmit = () => {
        if(userData.username.length <= 3) {
            return setError({ type: 'username', msg: 'username must contain 4 characters' })
        }

        if(userData.password.length <= 8) {
            return setError({ type: 'password', msg: 'password must contain 8 characters' })
        }

        if(userData.confirmPassword !== userData.password) {
            return setError({ type: 'confirmPassword', msg: 'password and confirm password must be same' })
        }

        setError({ type: '', msg: '' })
        alert("Form Submitted");
        setUserData(InitialFormState);
    }


    return (
        <div className="w-full h-full border p-10">
            <div className="w-full flex flex-col items-center justify-center">
                <div className="flex w-full flex-col gap-2 items-start pb-5">
                    <label htmlFor="username">User Name</label>
                    <input placeholder="enter name" type='text' value={userData.username} name="username" onChange={handleOnChange}/>
                    { error.type == 'username' && <span className="text-red-500">{ error.msg }</span> }
                </div>

                <div className="flex w-full flex-col gap-2 items-start pb-5">
                    <label htmlFor="password">Password</label>
                    <input placeholder="enter password" type='password' value={userData.password} name="password" onChange={handleOnChange}/>
                    { error.type == 'password' && <span className="text-red-500">{ error.msg }</span> }
                </div>

                <div className="flex w-full flex-col gap-2 items-start pb-5">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input placeholder="confirm password" type='password' value={userData.confirmPassword} name="confirmPassword" onChange={handleOnChange}/>
                    { error.type == 'confirmPassword' && <span className="text-red-500">{ error.msg }</span> }
                </div>

                <div className="pt-5">
                    <button onClick={handleSubmit}>Submit</button>
                </div>
            </div>
        </div>
    )
}

export default ApplicationForm;