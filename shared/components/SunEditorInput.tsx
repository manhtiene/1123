"use client"

import SunEditor from "suneditor-react"
import "suneditor/dist/css/suneditor.min.css"

interface SunEditorInputProps {
  value: string
  onChange: (value: string) => void
}

export default function SunEditorInput({ value, onChange }: SunEditorInputProps) {
  return (
    <div className="border rounded p-2 bg-white">
      <SunEditor
        setContents={value}
        onChange={onChange}
        setOptions={{
          buttonList: [
            ["bold", "italic", "underline", "strike"],
            ["list", "align", "fontSize"],
            ["fontColor", "hiliteColor"],
            ["link", "video"], // Added "video" here
            ["undo", "redo"],
            ["removeFormat"],
          ],
          height: "200px",
        }}
      />
    </div>
  )
}
