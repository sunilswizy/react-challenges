import { useEffect, useState } from "react";


const FetchUserComponent = () => {
    const [loading, setLoading] = useState(false);
    const [userData, setUserData] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');
            const data = await response.json();
            setLoading(false);
            setUserData(data);
        }

        fetchData();
    }, []);

    return (
        <div>
            {
                loading ? 
                <h1>Loading...</h1>
                : 
                <div className="flex w-full flex-col items-start">
                    {
                        userData.map((user) => (
                            <div key={user.id}>
                                <h4>{user.title}</h4>
                                <p>{user.body}</p>
                            </div>  
                        ))
                    }
                </div>
            }
        </div>
    )
} 

export default FetchUserComponent;