import Message from "./Message"
import Post from "./Post"
import Stories from "./Stories"
import './home.css'
function Home() {
    return (
        <>
        <div className='home'>
        <div className='container'>
        <div className='home-page'>
        <Stories />
        <Post />
        </div>
        <div className='contact-page'>
            <Message />
        </div>
        </div>
        </div>
        </>
    )
}

export default Home
