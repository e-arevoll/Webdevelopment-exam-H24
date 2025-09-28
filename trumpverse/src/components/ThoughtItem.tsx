import { FC } from "react";
import IThought from "../interfaces/IThought";
import 'bootstrap/dist/css/bootstrap.min.css';
import ThoughtService from "../services/ThoughtService";

const ThoughtItem : FC<IThought> = ({id, title, content, category, platform, image}) => {

    const imageUrl = image ? `${ThoughtService.getImageEndpoint()}${image}`: null;
    
    return(
        <div className="col-md-6">
        <article className="article-column">
            <div className="row">
                <h3 className="article-column__title col">{title}</h3>
                <p className="article-column__id col">ID: {id}</p>
            </div>
            <div className="col">
                {imageUrl && (<img src={imageUrl} className="uploaded-image col" alt={title} />)}
                <p className="article-column__content col">{content}</p>
            </div>
            <p className="article-column__metadata">Category: {category} <br /> Published on: {platform}</p>
            
        </article>
        </div>
    )
}

export default ThoughtItem;