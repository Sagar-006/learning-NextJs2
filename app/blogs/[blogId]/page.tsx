export default async function blogs({params}:any){

    const data = await params;
    return <div>
        hi there 
        <br/>
        {JSON.stringify(data)}
    </div>
}