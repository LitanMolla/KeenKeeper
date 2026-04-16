'use client'
import TimeLineCard from "@/components/TimeLineCard"
import { ContextAPI } from "@/provider/ContextAPI"
import { useContext } from "react"

const Timeline = () => {
  const { timelineData } = useContext(ContextAPI)?.data || []
  return (
    <div>
      <div className="container my-10 md:my-15">
        <h2 className="text-3xl font-bold mb-6">Timeline</h2>
        <select name="" id="" className="bg-white px-6 py-3 border border-gray-200 rounded-lg ring-0 outline-0">
          <option value="">All</option>
          <option value="calls">Calls</option>
          <option value="texts">Texts</option>
          <option value="videos">Videos</option>
        </select>
        <div className="mt-6 space-y-4">
          {timelineData.map((item)=><TimeLineCard key={item.id} item={item}/>)}
        </div>
      </div>
    </div>
  )
}

export default Timeline