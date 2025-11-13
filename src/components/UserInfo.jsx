import { useEffect, useState } from "react"

const UserInfo = ({userId}) => {

    const [user, setUser] = useState(null);

    useEffect(() => {

        let getUser = async () => {
            let response = await fetch("https://jsonplaceholder.typicode.com/users/" + userId)
            let json = await response.json();
            setUser(json);
        }

        getUser();

    },[])

    return(
    <>
        <h3>User Id: {userId}</h3>
        { user && <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>City:</strong> {user.address.city}</p>
        </>}
    </>)
}

export default UserInfo