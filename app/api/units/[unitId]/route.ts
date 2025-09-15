import db from "@/db/drizzle";
import { units } from "@/db/schema";
import { getIsAdmin } from "@/lib/admin";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export const GET =async (req:NextRequest,{params}:{params:{unitId:number}})=>{
   if(!getIsAdmin()){
    return new NextResponse("Unauthorized ",{status:403})
   }
    const data=await db.query.units.findFirst({
        where:eq(units.id,params.unitId)
    })

    return NextResponse.json(data)

}

export const PUT =async (req:NextRequest,{params}:{params:{unitId:number}})=>{
   if(!getIsAdmin){
    return new NextResponse("Unauthorized ",{status:403})
   }

   const body=await req.json();
    const data=await db.update(units).set({
        ...body,
    }).where(eq(units.id,params.unitId)).returning();

    return NextResponse.json(data)

}

export const DELETE =async (req:NextRequest,{params}:{params:{unitId:number}})=>{
   if(!getIsAdmin){
    return new NextResponse("Unauthorized ",{status:403})
   }

    const data=await db.delete(units).where(
        eq(units.id,params.unitId)
    ).returning();

    return NextResponse.json(data)

}