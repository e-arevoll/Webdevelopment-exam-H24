import { useContext } from "react";
import { ThoughtContext } from "../contexts/ThoughtContext";
import IThoughtContext from "../interfaces/IThoughtContext";
import ThoughtItem from "./ThoughtItem";

const ThoughtList = () => {
    const {thoughts} = useContext(ThoughtContext) as IThoughtContext;

    const createAndGetThoughtJSX = () => {
        const thoughtJSX = thoughts.map( (thought, index) => {
            return(
                <ThoughtItem
                key={"thought" + index}
                id={thought.id}
                title={thought.title}
                content={thought.content}
                category={thought.category}
                platform={thought.platform}
                image={thought.image}
                />
            )
        });
        return thoughtJSX;
    }
    return(
        <section className="row" id="thought-list-box">
            {createAndGetThoughtJSX()}
        </section>
    )
}

export default ThoughtList;