import { useState } from "react"
import UserInfo from "./UserInfo"

const Post = ({data}) => {

    const [showInfo, setShowInfo] = useState(false);

    return(<li style={{border:"2px solid white"}}>
        <h2>#{data.id} - {data.title}</h2>
        <p>{data.body}</p>
        {!showInfo && <button onClick={() => {setShowInfo(true)}}>Get user information</button>}
        {showInfo && <UserInfo userId={data.userId}/>}
        </li>)
}

export default Post