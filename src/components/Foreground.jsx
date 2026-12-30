import Card from "./Card"
import { useRef } from "react"



const Foreground = () => {

  const ref = useRef(null);

  const data = [
    {
      desc:"Lorem, ipsum dolor sit amet consectetur adipisicing.",
      filesize:".2mb",
      close:true,
      tag:{isOpen:true , tagTitle:"Download Now" , tagColor:"blue"},
    },
    {
      desc:"Lorem, ipsum dolor sit amet consectetur adipisicing.",
      filesize:".9mb",
      close:false,
      tag:{isOpen:false , tagTitle:"Download Now" , tagColor:"green"},
    },
    {
      desc:"Lorem, ipsum dolor sit amet consectetur adipisicing.",
      filesize:".5mb",
      close:true,
      tag:{isOpen:true , tagTitle:"Upload..." , tagColor:"green"},
    },
  ];
  return (
    <div ref={ref} className="fixed p-5 top-0 left-0 z-[3] w-full h-full flex gap-5 flex-wrap">
        {data.map((item)=>(
          <Card data={item} reference={ref}/>
        ))}
        
    </div>
  )
}

export default Foreground
