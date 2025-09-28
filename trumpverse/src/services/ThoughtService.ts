import axios from "axios";
import IThought from "../interfaces/IThought";

const ThoughtService = (()=>{   // IIEF, skaper en singleton service
    const thoughtControllerEndPoint = "http://localhost:5022/api/thought/";  // endepunktet for WebApi'et
    const imageUploadControllerEndpoint = "http://localhost:5022/api/ImageUpload"; // controlleren for bildeopplast
    const imageEndpoint = "http://localhost:5022/images/" // der bildene er lagret i api'et

    const getAllThoughts = async () : Promise<IThought[]> => {
        const result = await axios.get(thoughtControllerEndPoint);  // Get-kall mot endepunktet.
        return result.data as IThought[];   // svaret på kallet returneres, og legges til et array av IThought-objekter.
    }

    const getThoughtById = async (id: number) : Promise<IThought | null> => {
        if(id!=null && id!=undefined){ 
           try {
            const result = await axios.get(thoughtControllerEndPoint + id); 
            return result.data as IThought;
           }catch(e) {
                console.log("Error from getThoutghById in ThoughtService", e)
                return null;
           }
        }else{
            return null;
        }
    }

    const getByPlatform = async (platform: string) : Promise<IThought[]> =>{
        if(platform != null && platform != undefined && platform.trim().length > 0){
            try {
                const result = await axios.get(`${thoughtControllerEndPoint}get/${platform}`);
                return result.data as IThought[];
            } catch (e) {
                console.log("Error from getByPlatform in ThoughtService:", e);
                return [];
            }
        } else {
            return [];
        }
    }

    const postThought = async (newThought: IThought, newThoughtImage?: File | null) : Promise<IThought | null> => {
        try {
            const result = await axios.post(thoughtControllerEndPoint, newThought);

            var imageUrl = null;
            const formData = new FormData();
            if(newThoughtImage){
                formData.append("file", newThoughtImage);   
                const resultUpload  = await axios({
                    url: imageUploadControllerEndpoint,
                    method:"POST",
                    data: formData,
                    headers: {"Content-Type": "multipart/form-data"}
                });

                if (resultUpload.data && resultUpload.data.url) {
                    imageUrl = resultUpload.data.url;
                } else {
                    imageUrl = null;
                    console.log("No image was uploaded and that is ok :)");
                }

                formData.delete("file") 
            }

            if(imageUrl) {
                newThought.image = imageUrl;
            } else {
                newThought.image = null;
            }
            console.log(result);
            return result.data;
        } catch (e) {
            console.log("Error from postThought in ThoughtService", e);
            return null;
        }
    }

    const getImageEndpoint = () => {
        return imageEndpoint;
    }

    const putThought = async (updatedThought: IThought, updatedImage?: File) : Promise<IThought | null> => {
        try {
            const result = await axios.put(thoughtControllerEndPoint, updatedThought);
            var imageUrl = null;
            const formData = new FormData;

            if(updatedImage){
                formData.append("file", updatedImage);   
                const resultUpload  = await axios({
                    url: imageUploadControllerEndpoint,
                    method:"PUT",
                    data: formData,
                    headers: {"Content-Type": "multipart/form-data"}
            });

            if (resultUpload.data && resultUpload.data.url) {
                imageUrl = resultUpload.data.url;
            } else {
                console.log("No image was uploaded and that is ok :)");
            }
            formData.delete("file");
        }
        console.log(result);
        return result.data;
            
        } catch (e) {
            console.log("Error from putThought in ThoughtService", e);
            return null;
        }
    }

    const deleteThought = async (id: number) : Promise<IThought | null> => {
        try {
            const result = await axios.delete(thoughtControllerEndPoint + id);
            return result.data;
        } catch (e) {
            console.log("Error from deleteThought in ThoughtService", e);
            return null;
        }
    }

    return {
        getAllThoughts,
        getThoughtById,
        getByPlatform,
        postThought,
        getImageEndpoint,
        putThought,
        deleteThought
    }
})();

export default ThoughtService;