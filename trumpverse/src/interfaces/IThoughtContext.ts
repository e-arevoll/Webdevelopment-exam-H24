import IThought from "./IThought";

interface IThoughtContext{
    thoughts: IThought[],
    getThoughtById: (id: number) => Promise<IThought | null>,
    getByPlatform: (platform: string) => Promise<IThought[]>,
    postThought: (newThought: IThought, newThoughtImage: File) => Promise<IThought | null>,
    putThought: (updatedThought: IThought, updatedImage: File | undefined) => Promise<IThought | null>,
    deleteThought: (id: number) => void
}

export default IThoughtContext;