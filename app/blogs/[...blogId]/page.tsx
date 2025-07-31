import axios from "axios";

export default async function blog({params}:any){
    const blogId = (await params).blogId;

    // const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${blogId}`);

    // const data = response.data;
    return <div>
        {
            JSON.stringify(blogId)
        }

        <br/>

        
    </div>
}