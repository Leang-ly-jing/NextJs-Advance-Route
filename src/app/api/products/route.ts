import { error } from "console";
import { NextResponse } from "next/server";

export async function GET(){
    //logic fetch data
    const response = await fetch(process.env.BASE_ISHOP_API_URL+ '/products');
    const data = await response.json();

    if(response?.ok){
        return NextResponse.json({
            success : true,
            data 
        })
    }

    return NextResponse.json({error: 'fetch error'}, {status:500})

}