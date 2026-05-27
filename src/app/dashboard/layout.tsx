import { AsideComponentDashboard } from "@/components/dashboard/AsideComponentDashboard";
import React from "react";

export default function DashboardLayout(
    {children,products,blogs, setting}:{
        children :React.ReactNode,
        products: React.ReactNode,
        blogs :React.ReactNode,
        setting: React.ReactNode, 
    }
){
    return (
       
    <div className="grid grid-cols-5 ">
      <AsideComponentDashboard />
      <section className="grid col-span-4">
        <div className="bg-red-200 p-8" >{children}</div>
        <div className="bg-red-400 p-8">{products}</div>
        <div className="bg-red-600 p-8"> {blogs}</div>
        <div className="bg-red-800 p-8">{setting}</div>
      </section>
    </div>
    )
}
