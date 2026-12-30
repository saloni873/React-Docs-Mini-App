import { CgNotes } from "react-icons/cg";
import { MdPending } from "react-icons/md";
import { IoMdCloseCircle } from "react-icons/io";
import { motion } from "motion/react"

const Card = ({data, reference}) => {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} dragElastic={0.2} className="relative w-60 h-72 rounded-[50px] bg-zinc-900/90 text-white px-8 py-10 overflow-hidden">
        <CgNotes />
        <p className="text-sm leading-tight mt-5 font-semibold">{data.desc}</p>
        <div className="footer absolute bottom-0 w-full left-0">
            <div className="flex items-center justify-between py-3 px-8 mb-5 ">
                <h5>{data.filesize}</h5>
                <span className="w-7 h-7 bg-zinc-200 rounded-full flex items-center justify-center">
                  {data.close ? <IoMdCloseCircle size=".9em" color="#000"/> : <MdPending size=".9em" color="#000"/>}
                  
                </span>
                
            </div>
            {data.tag.isOpen && (
              <div className={`tag w-full h-12 ${data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-700"} flex items-center justify-center`}>
              <h3 className="text-md ">{data.tag.tagTitle}</h3>
            </div>
            )}
            
        </div>
    </motion.div>
  )
}

export default Card
