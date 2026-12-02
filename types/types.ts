export interface CategoryProps {
   id:string,
   name:string,
   slug:string,
   description:string
}


export interface CarMakeProps{
   id:string,
   name:string,
   slug:string
}

export interface CarModelProps {
   id: string,
   name: string,
   slug: string,
   makeId: string
}