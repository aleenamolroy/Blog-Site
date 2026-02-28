import { Category } from "../../category/models/category.model";

export interface AddBlogPostRequest{
    title:string;
    shortDescription:string;
    content:string;
    featuredUrl:string;
    urlHandle:string;
    author:string;
    publisheDate:Date;
    isVisible:boolean;
    categories:String[];
}
export interface BlogPost{
    id:string;
    title:string;
    shortDescription:string;
    content:string;
    featuredUrl:string;
    urlHandle:string;
    author:string;
    publisheDate:string;
    isvisible:boolean;
    categories:Category[];
}

export interface UpdateBlogPostRequest{
    title:string;
    shortDescription:string;
    content:string;
    featuredUrl:string;
    urlHandle:string;
    author:string;
    publisheDate:Date;
    isVisible:boolean;
    categories:String[];
}