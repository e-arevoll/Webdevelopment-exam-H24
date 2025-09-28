import { useState, ChangeEvent, useContext } from "react";
import ThoughtList from "../ThoughtList";
import IThoughtContext from "../../interfaces/IThoughtContext";
import { ThoughtContext } from "../../contexts/ThoughtContext";

const RegisterThought = () => {
    const {postThought} = useContext(ThoughtContext) as IThoughtContext;

    const [title, setTitle] = useState<string>("");
    const [content, setContent] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [platform, setPlatform] = useState<string>("");
    const [image, setImage] = useState<File | null>(null);

    const [message, setMessage] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<boolean>(false);

    const showSuccessMessage = () => {
        setMessage(true);
        setTimeout(() => {
            setMessage(false); 
        },
        5000
        );
    }

    const showErrorMessage = () => {
        setErrorMessage(true);
        setTimeout(() => {
            setErrorMessage(false); 
        },
        5000
        );
    }

    const resetFormFields = () => {
        setTitle("");
        setContent("");
        setCategory("");
        setPlatform("");
        setImage(null);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        switch(e.target.name){
            case "title":
                setTitle(e.target.value);
            break;
            case "content":
                setContent(e.target.value);
            break;
            case "category":
                setCategory(e.target.value);
            break;
            case "platform":
                setPlatform(e.target.value);
            break;
            case "image":
                const file = e.target.files?.[0] || null;
                    setImage(file)
            break;
        }
    }

    const registerThought = async () => {

        const newThought = {
            title: title,
            content: content,
            category: category,
            platform: platform,
            image: image ? image.name : undefined
        };

        const result = await postThought(newThought, image as File);

        if(result) {
            console.log(result.title + "was registered");
            showSuccessMessage();
            resetFormFields();
        } else {
            showErrorMessage();
            console.log("The post was not successfully updated!");
        }
    }

    return(
        <section className="container-fluid">
            <header>
                <h4>Register new thought</h4>
            </header>
            <section>
                <div className="row">
                <section  className="formfield col col-2">
                    <div className="formfield__box">
                        <label htmlFor="register-form-title">Title</label>
                        <input id="register-form-title" name="title" value={title} onChange={handleChange}/>
                    </div>
                    <div className="formfield__box">
                        <label htmlFor="register-form-content">Content</label>
                        <input id="register-form-content" name="content" value={content} onChange={handleChange}/>
                    </div>
                    <div className="formfield__box">
                    <label htmlFor="register-form-category">Category</label>
                    <input id="register-form-category" name="category" value={category} onChange={handleChange}/>
                    </div>
                    <div className="formfield__box">
                        <label htmlFor="register-form-platform">Platform</label>
                        <input id="register-form-platform" name="platform" value={platform} onChange={handleChange}/>
                    </div>
                    <div className="formfield__box">
                        <label htmlFor="register-form-image">Image</label>
                        <input id="register-form-image" name="image" type="file" onChange={handleChange}/>
                    </div>
                    <button className="formfield__btn" onClick={registerThought}>Publish!</button>
                    <section>
                            {
                                message? <p>Thought was updated successfully</p> : <></>
                            }    
                            {
                                errorMessage? <p>Something went wrong!</p> : <></>
                            }
                    </section>
                </section>

                <section className="post-list col col-span-8">
                    <ThoughtList/> 
                </section>
                </div>
            </section>  
        </section>
    )
}

export default RegisterThought;