

import slugify  from  "slugify"

export function generateSlug(title:string) : string {
  return slugify(title,{
          lower:true, //make lowercase
          strict:true, //remove special characters
          trim:true, //remove the spaces
  })
}