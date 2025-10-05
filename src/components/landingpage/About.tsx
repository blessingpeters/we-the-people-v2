import React from 'react'

const About: React.FC = () => {
    return (
        <section className="bg-secondary py-20 px-4">
            <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
                <div className="flex-1">
                    <p className="text-primary text-3xl sm:text-4xl lg:text-6xl font-bebas">Everything You Need to Make a Change</p>
                </div>
                <div className=" max-lg:flex-1 lg:w-[70%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h3 className="font-bebas text-lg">Card Title 1</h3>
                        <p className="text-sm">Card description goes here.</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h3 className="font-bebas text-lg">Card Title 2</h3>
                        <p className="text-sm">Card description goes here.</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h3 className="font-bebas text-lg">Card Title 3</h3>
                        <p className="text-sm">Card description goes here.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
