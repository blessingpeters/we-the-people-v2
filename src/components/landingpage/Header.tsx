import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../common/Button'
import WLogo from '../common/WLogo'

const offerings = [
    { icon: "flames", text: "Trending News" },
    { icon: "polls", text: "Engaging Polls" },
    { icon: "users", text: "Leader Directory" },
    { icon: "gavel", text: "Acts & Bills Watch" },
];

const badges = [
    { icon: "badge", text: "Independent" },
    { icon: "scale", text: "Non Partisan" },
    { icon: "map", text: "100% built in Nigeria" },
];

const Header: React.FC = () => {
    return (
        <section className="relative min-h-screen text-secondary font-grotesk">
            <nav className="absolute top-0 left-0 right-0 w-full z-10 ">
                <div className="container mx-auto flex justify-between items-center py-4 max-sm:px-4 p-0">
                    <div className="flex items-center gap-2">
                        <WLogo />
                        <p className="text-sm md:text-lg text-nowrap font-semibold font-grotesk">We The People</p>
                    </div>
                    <Link to="/login" className="font-bebas border !border-secondary text-secondary text-sm rounded-full p-2.5 px-6  w-max lg:w-50 text-center">
                        Login
                    </Link>
                </div>
            </nav>
            <video autoPlay loop muted className="w-full h-full">
                <source src="/assets/herovideo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="absolute sm:bottom-0 bg-primary py-16 px-4 w-full">
                <div className="container mx-auto flex flex-col sm:flex-row gap-6 relative py-6">
                    <div className="absolute -top-26 w-max left-1/2 transform -translate-x-1/2 font-bebas text-center space-y-2">
                        <p>Our Offerings 📌</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center">
                            {offerings.map((offering, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-center gap-3 text-sm rounded-xl bg-primary p-2 w-full sm:w-44"
                                >
                                    <img src={`/assets/icons/${offering.icon}.svg`} alt={offering.text} />
                                    <span>{offering.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="text-5xl sm:text-7xl lg:text-9xl font-bebas max-lg:flex-1 lg:w-3/5">Your Voice Can Shape Nigeria</p>
                    <div className="flex-1 space-y-6">
                        <p className="lg:text-xl tracking-wide">
                            Join thousands of Nigerians making their voices heard. From local issues to national policies,
                            your participation drives real change in our democracy
                        </p>

                        <Button className="font-bebas !bg-secondary ring-2 ring-secondary !py-2 !px-12">
                            Join the Conversation
                        </Button>

                        <div className="flex gap-4">
                            {badges.map((badge, index) => (
                                <div key={index} className="flex items-center gap-1 font-bebas text-sm">
                                    <img src={`/assets/icons/${badge.icon}.svg`} alt={badge.text} />
                                    <span>{badge.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Header
