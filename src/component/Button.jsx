export default function Button({children, ...props}) {
  return (
    <button className="border-1 border-black py-2 px-6 
    uppercase font-primary text-black text-t7
    hover:bg-black hover:text-white transition-colors duration-300" {...props}>
        {children}
    </button>
  )
}
