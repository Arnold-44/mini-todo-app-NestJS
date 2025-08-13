
//on creait notre type 'Todo'
export interface Todo{
    id: number;
    title: string;
    done: boolean;
    description?: string;//utilise le '?' dans le cas que sa soit optionnel
}