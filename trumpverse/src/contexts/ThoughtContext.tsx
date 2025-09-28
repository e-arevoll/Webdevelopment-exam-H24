import { useState, useEffect, createContext, FC } from "react";
import IThought from "../interfaces/IThought";
import IThoughtContext from "../interfaces/IThoughtContext";
import IProps from "../interfaces/IProps";
import ThoughtService from "../services/ThoughtService";

export const ThoughtContext = createContext<IThoughtContext | null>(null);

export const ThoughtProvider : FC<IProps> = ({children}) => {

    const [thoughts, setThought] = useState<IThought[]>([]);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        getAndSetThoughtsFromService();
    }, []);

    // http-request-funksjiner som sendes backend; henter alle postene
    const getAndSetThoughtsFromService = async () => {
    const thoughtsFromService = await ThoughtService.getAllThoughts();
    setThought(thoughtsFromService);
    }

    // hent/les basert op id
    const getThoughtById = async (id: number) : Promise<IThought | null> => {
        if( id != null && id != undefined && id.toString().length > 0 ){
            const thoughtsFromService = await ThoughtService.getThoughtById(id);
            console.log(thoughtsFromService);
            return thoughtsFromService;
        }else{
            setMessage("Not found!");
            return null;    
        }
    }

    // hent/les post basert på plattform
    const getByPlatform = async (platform: string) : Promise<IThought[]> => {
        if(platform){
            const thoughtsFromService = await ThoughtService.getByPlatform(platform);
            console.log(thoughtsFromService);
            return thoughtsFromService;
        } else {
            setMessage(`Found nothing`);
            return [];
        }
    }
    // registrere post
    const postThought = async (newThought: IThought, newThoughtImage?: File) : Promise<IThought | null> => {
        const result = await ThoughtService.postThought(newThought, newThoughtImage);

        if(!result) {
            setMessage("Something happened, could not be posted.");
            return null;
        }
        setThought([result, ...thoughts]);
        setMessage(`${result?.title} added!`);
        return result;
    }
    // Endre post
    const putThought = async (updatedThought: IThought, updatedImage?: File) : Promise<IThought | null> => {
        const result = await ThoughtService.putThought(updatedThought, updatedImage);
        
        if(result != null) {
            getAndSetThoughtsFromService();
            console.log(`${result?.title} was updated`);
            return updatedThought;
        }
        console.log(`Update failed.`);
        return null;
    }
    // Slett post
    const deleteThought = async (id: number) => {
        await ThoughtService.deleteThought(id);
        getAndSetThoughtsFromService();
        setMessage(`Deleted!`);

    }

    return(
        // Value angir hva som skal være tilgjengelig fra Context
        <ThoughtContext.Provider value={{
            thoughts, getThoughtById, getByPlatform, postThought,
            putThought, deleteThought}}>
            {children}
            {message && <div>{message}</div>}
        </ThoughtContext.Provider>
    )
}

