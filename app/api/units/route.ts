import { NextResponse } from "next/server";
import db from "@/db/drizzle";
import { units } from "@/db/schema";
import { getIsAdmin } from "@/lib/admin";
import { getUnitsWithCourse } from "@/actions/admin-actions/challenge";

export const  GET=async()=>{
    if(!getIsAdmin())
    {
        return new NextResponse("Unauthorized",{status:401})
    }
    // const data=await db.query.units.findMany();
    const data = await getUnitsWithCourse(); 

    return NextResponse.json(data)
}

export const  POST=async(req:Request)=>{
    if(!getIsAdmin())
    {
        return new NextResponse("Unauthorized",{status:401})
    }
    const body=await req.json();
    const data=await db.insert(units).values({
        ...body
    }).returning();

    return NextResponse.json(data[0]);
}