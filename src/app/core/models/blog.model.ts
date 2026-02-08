export interface Blog { 
    id: string;
    title: string;
    content: string;
    author: {
        id: string;
        name: string;
        email: string;
    };
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface BlogCreateRequest { 
    title: string;
    content: string;
    published?: boolean;
}

export interface BlogUpdateRequest { 
    title?: string;
    content?: string;
    published?: boolean;
}