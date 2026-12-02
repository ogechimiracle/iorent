'use client'

import { getAllCarMake, createCarModel, getAllCarModels } from "@/api/carService"
import AdminPageHeader from "@/components/admin/pageheader"
import Modal from "@/components/modal"
import { useState, useEffect } from "react"
import { toast } from "react-toastify"
import {
  DataTable,
  DataTableAction,
  DataTableColumn,
} from "@/components/data-table/data-table";
import { CarModelProps } from "@/types/types"



export default function AdminCarModelsPage(){

   const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
   const [isLoading, setIsLoading] = useState<boolean>(false)
   const [make, setMake] = useState([])
   const [models, setModels] = useState([])
   const [refresh, setRefresh] = useState<boolean>(false)
   const [form, setForm] = useState({
      "name":"",
      "slug":"",
      "makeId":""
   })

   const columns: DataTableColumn<any>[] = [
     { key: "id", label: "Model ID" },
     { key: "name", label: "Vehicle Model Name" },
     { key: "slug", label: "Slug" },
   ];

   const actions: DataTableAction<CarModelProps>[] = [
               {
                 label: "View",
                 onClick: (vehicle) => console.log("View", vehicle),
               },
               {
                 label: "Edit",
                 onClick: (vehicle) => console.log("Edit", vehicle),
               },
               {
                 label: "Delete",
                 variant: "destructive",
                 onClick: (vehicle) => console.log("Delete", vehicle),
               },
         ];


   const handleSubmit = async(e:React.FormEvent<HTMLFormElement>)=>{
      e.preventDefault()
      setIsLoading(true)
      try{
         const res = await createCarModel(form)
         if(res.status){
            setRefresh(!refresh)
            setIsModalOpen(false)
            setForm({
               "name":"",
               "slug":"",
               "makeId":""
            })
            toast.success(res.message)
         }else{
            toast.error(res.message)
         }
      }catch(err){
         console.log(err)
      }finally{
         setIsLoading(false)
      }
   }


   useEffect(()=>{
      async function getMakes(){
         const res = await getAllCarMake()
         setMake(res.data)
      }
      getMakes()
   },[])

   useEffect(()=>{
      async function getModels(){
         const res = await getAllCarModels()
         setModels(res.data)
      }
      getModels()
   },[refresh])

   return (
     <div>
       <AdminPageHeader
         title="Managers Car Models"
         subtitle="Add, remove, edit or update car makes models"
         action={() => setIsModalOpen(true)}
         actionText="Create Model"
       />

       <div className="mt-5">
         <DataTable
           data={models}
           columns={columns}
           actions={actions}
           searchKey="name"
           searchable
           selectable
           pagination
           pageSize={5}
         />
       </div>

       <Modal
         title="Create Car Model"
         isOpen={isModalOpen}
         onClose={() => setIsModalOpen(!isModalOpen)}
       >
         <form onSubmit={handleSubmit}>
           <div className="mb-3">
             <label htmlFor="">Model Name</label>
             <input
               type="text"
               name=""
               id=""
               className="form-control"
               value={form.name}
               onChange={(e) => setForm({ ...form, name: e.target.value })}
             />
           </div>
           <div className="mb-3">
             <label htmlFor="">Model Slug</label>
             <input
               type="text"
               name=""
               id=""
               className="form-control"
               value={form.slug}
               onChange={(e) => setForm({ ...form, slug: e.target.value })}
             />
           </div>

           <div>
             <label>Select Car Make</label>
             <select
               name=""
               id=""
               value={form.makeId}
               onChange={(e) => setForm({ ...form, makeId: e.target.value })}
               className="form-control"
             >
               {make.length > 0 &&
                 make.map((item) => (
                   <option
                     key={item.id}
                     value={item.id}
                     className="capitalize text-black"
                   >
                     {item.name}
                   </option>
                 ))}
             </select>
           </div>

           <button
             disabled={isLoading}
             className="bg-blue-500 text-white px-5 py-2.5 rounded-lg mt-3"
           >
             {isLoading ? "Please wait..." : "Save Model"}
           </button>
         </form>
       </Modal>
     </div>
   );
}