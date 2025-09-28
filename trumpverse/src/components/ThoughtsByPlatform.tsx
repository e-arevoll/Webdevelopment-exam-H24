import { ChangeEvent, useContext, useState } from "react"
import { ThoughtContext } from "../contexts/ThoughtContext"
import IThoughtContext from "../interfaces/IThoughtContext"
import IThought from "../interfaces/IThought";
import ThoughtItem from "./ThoughtItem";

const ThoughtsByPlatform = () => {
    const {getByPlatform} = useContext(ThoughtContext) as IThoughtContext;

    const [searchTerm, setSearchTerm] = useState<string>("")
    const [thoughts, setThoughts] = useState<IThought[]>([]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const getThoughtsByPlatform = async () => {
        if(searchTerm){
            const result = await getByPlatform(searchTerm);
            if(result){
                setThoughts(result);
            }
        }
    }

    return(
        <section>
            <div className="user-msg-instruction">
                <h2>
                    Search Presidential Posts by Platform
                </h2>
                <div>
                    Dedicated employees! <br />
                    As part of our mission to stay informed and connected, you can now easily search for all official posts made by the President across various platforms.<br />
                    Select a platform below to view the latest updates and communications.<br /><br />
                    <h5>Available Platforms:</h5>
                    <ul>
                        <li>Twitter</li>
                        <li>Facebook</li>
                        <li>Official Website</li>
                        <li>Truth Social</li>
                    </ul><br />
                    Simply type what platform need to access all related posts and stay up-to-date with the President's latest directives and announcements.
                </div>
            </div>
            <label htmlFor="search-form-platform">Search:</label>
            <input
                id="search-form-platform"
                type="text"
                placeholder="Search platform"
                value={searchTerm}
                onChange={handleChange}
            />
            
            <button className="formfield__btn" id="ok-btn" onClick={getThoughtsByPlatform}>Ok</button>

            <div className="row" id="platform-search-result">
                {thoughts.map(thought => (
                    <ThoughtItem key={thought.id} {...thought}/>
                ))}
            </div>
        </section>
    )
};

export default ThoughtsByPlatform;