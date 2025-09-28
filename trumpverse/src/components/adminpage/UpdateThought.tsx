import ThoughtList from "../ThoughtList";
import IThoughtContext from "../../interfaces/IThoughtContext";
import IThought from "../../interfaces/IThought";
import { useContext, useState, ChangeEvent } from "react";
import { ThoughtContext } from "../../contexts/ThoughtContext";

const UpdateThought = () => {
    // Bruke useContext hook for å få tilgang til funksjoner i ThoughtContext kontexten
    const {putThought, getThoughtById, deleteThought} = useContext(ThoughtContext) as IThoughtContext;
    // Definerer state variabler for ulike variabler med useState hook
    const [id, setId] = useState<string>("");
    const [title, setTitle] = useState<string>("");
    const [content, setContent] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [platform, setPlatform] = useState<string>("");
    const [image, setImage] = useState<File | null>(null);

    // Definerer state for variabler for meldinger til bruker.
    const [message, setMessage] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<boolean>(false);
    const [idMessage, setIdMessage] = useState<boolean>(false);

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

    const idNotFoundMessage = () => {
        setIdMessage(true);
        setTimeout(() => {
            setIdMessage(false); 
        },
        5000
        );
    }

    // Resetter feltene på nettsiden.
    const resetFormFields = () => {
        setId("");
        setTitle("");
        setContent("");
        setCategory("");
        setPlatform("");
    };


    // Henter en post etter Id ved å bruke getThoughtById, og så
    // oppdaterer den state variablene (value i input-feltene) med data som er i postene
    const getPostByIdFromContext = async () => {
        if(id != null && id != undefined && id.toString().length > 0) {
            
            const post = await getThoughtById(parseInt(id));

            if(post != null) {
                setTitle(post.title ?? "");
                if(post.content != null) {
                    setContent(post?.content);
                }
                if(post.category != null) {
                    setCategory(post?.category);
                }
                if(post.platform != null) {
                    setPlatform(post?.platform);
                }
            } else {
                console.log("Post doesn't exist! ");
                idNotFoundMessage();
            }
        }
    }
    
    // Håndterer endringer til input-felter og oppdaterer korresponderende state variabler
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        switch(e.target.name){
        case "id":
            setId(e.target.value);
        break;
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

    const updatePostWithContext = async () =>  {

        const postToUpdate : IThought = {
            id: parseInt(id),
            title: title,
            content: content,
            category: category,
            platform: platform,
            image: image ? image.name : undefined
        };

        const result = await putThought(postToUpdate, image as File);

        if(result) {
            console.log("Post was updated successfulley");
            showSuccessMessage();
            resetFormFields();
        } else {
            showErrorMessage();
            console.log("Something went wrong with the update" + result);
        }

        // Sjekker om objektet er av typen IThought
        if(isIThought(result)){
            showSuccessMessage();
            resetFormFields();
        } else {
            showErrorMessage();
        }
    }
    

    // Type guard: Denne funksjonen sjekker om et objekt er av typen IThought
    function isIThought(obj: any): obj is IThought {
        return obj && typeof obj.title === 'string' && typeof obj.content === 'string' && typeof obj.category === 'string' && typeof obj.platform === 'string';
        }

    // Sletter en post basert på en id
    const deleteThoughtWithContext = () => {
        deleteThought(parseInt(id));
        resetFormFields();
    }
    
    return(
        <section className="container-fluid">
            <header>
                <h4>Edit post</h4>
            </header>
        
            <section>
                <p>Write the id number of the post you'd like to edit. Posts listed below.</p>

                <div className="row">
                    <section className="formfield col">
                        <div className="search-column col"><div className="formfield__box">
                            <label htmlFor="search-form-id">Select by ID</label>
                            <input  id="search-form-id" name="id" type="number" value={id} onChange={handleChange} />
                            <button className="formfield__btn" onClick={getPostByIdFromContext}>Get post</button>
                        </div>
                        <section className="col">
                            {
                                idMessage? <p>ID not found</p> : <></>
                            }    
                        </section>
                        </div>
                    </section>
                    <section className="formfield col">
                        <div className="formfield__box">
                            <label htmlFor="update-form-title">Title</label>
                            <input id="update-form-title" name="title" type="text" value={title} onChange={handleChange}/>
                        </div>
                        <div className="formfield__box">
                            <label htmlFor="update-form-content">Content</label>
                            <input id="update-form-content" name="content" type="text" value={content} onChange={handleChange}/>
                        </div>
                        <div className="formfield__box">
                            <label htmlFor="update-form-category">Category</label>
                            <input  id="update-form-category" name="category" type="text" value={category} onChange={handleChange}/>
                        </div>
                        <div className="formfield__box">
                            <label htmlFor="update-form-platform">Platform</label>
                            <input  id="update-form-platform" name="platform" type="text" value={platform} onChange={handleChange}/>
                        </div>

                        <div className="formfield__box label-box">
                        <label htmlFor="register-form-image">Image</label>
                        <input id="register-form-image" name="image" type="file" onChange={handleChange}/>
                        </div>
                            <button className="formfield__btn" onClick={updatePostWithContext}>Update post</button>
                            <button className="formfield__btn" onClick={deleteThoughtWithContext}>Delete post</button>
                            <button className="formfield__btn" onClick={resetFormFields}>Reset fields</button>
                            <p>Important notice about images: If you wish to keep the image you need to upload it again! If you want to delete it you can just press "Update post". Sorry for the inconvenience.</p>
                            <section>
                            {
                                message? <p>Thought was updated successfully</p> : <></>
                            }    
                            {
                                errorMessage? <p>Something went wrong!</p> : <></>
                            }
                            </section>
       
                    </section>
                
                    <section className="post-list row">
                        <ThoughtList />
                    </section>
                </div>
        </section>
        </section>
    );
};

export default UpdateThought;