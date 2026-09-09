export default function ProjectCard({ title, description, imageUrl, categories }) {
    return (
        <div className='bg-[rgba(25,12,91,0.6)] col-span-4 shadow-md ff-nunito-sans'>
            <img src={imageUrl} alt={title} className='w-full object-cover' />
            <div className='p-4'>
                <h2 className='text-white text-lg mb-2'>{title}</h2>
                <p className='text-white mb-4 text-sm'>{description}</p>
                <div className='flex flex-nowrap gap-3'>
                {categories.map((category, index) => {
                    return (
                        <span key={index} className='text-[#86DAB0] text-xs font-bold bg-[rgba(0,120,60,0.45)] border-[#00783C] border-2 px-3 py-1 rounded-full'>{category}</span>
                    )
                })}
                </div>
            </div>
        </div>
    )
}