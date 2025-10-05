import React from 'react'
import { Link } from 'react-router-dom'
import FooterLogo from '../common/FooterLogo';

interface FooterLink {
    title: string;
    href: string;
}

interface FooterSection {
    title: string;
    links: FooterLink[];
}


const Footer: React.FC = () => {
    return (
        <section className="bg-secondary text-white font-grotesk space-y-24">

            <div className="max-w-3xl mx-auto text-center py-10 bg-primary rounded-3xl space-y-8 p-4">
                <FooterLogo backgroundColor="white" textColor="#1E5854" className="w-max mx-auto" />
                <h2 className="text-2xl lg:text-4xl font-bebas ">Join & Get the Latest Updates</h2>
                <div className="flex justify-center bg-white w-full md:w-3/5 mx-auto p-1 rounded-full">
                    <input type="text" name="cta" id="cta" placeholder="email@sabi.com" className="flex-1 p-2 rounded-full outline-0 text-black" />
                    <button className="bg-primary p-3 px-5 text-sm font-bebas rounded-full">Sign Up</button>

                </div>
                <p>No spam. Just civic power.</p>
            </div>

            <footer className="bg-primary text-secondary rounded-t-4xl border-14 border-b-4 border-secondary/90">
                <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row justify-between gap-8">
                    <div>

                        <div className="flex items-center gap-2">
                            <FooterLogo />
                            <p className="lg:text-2xl font-bebas text-nowrap">We The People</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {footerSections.map((section, index) => (
                            <div key={index}>
                                <h4 className="font-bebas text-lg mb-4">{section.title}</h4>
                                <ul className="space-y-2">
                                    {section.links.map((link, linkIndex) => (
                                        <li key={linkIndex}>
                                            <Link
                                                to={link.href}
                                                className="hover:opacity-75 font-light text-sm"
                                                {...(link.href.startsWith('#') && {
                                                    as: 'a',
                                                    target: '_blank',
                                                    rel: 'noopener noreferrer'
                                                })}
                                            >
                                                {link.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="container mx-auto px-4 py-10">
                    <p className="text-center text-sm font-extralight">
                        Copyright © 2025 WeThePeople. - All rights reserved.
                    </p>
                </div>

            </footer>
        </section>
    )
}

export default Footer


const footerSections: FooterSection[] = [
    {
        title: "QUICK LINKS",
        links: [
            { title: 'Home', href: '/' },
            { title: 'Sign In', href: '/login' },
            { title: 'Sign Up', href: '/register' },
            { title: 'Features', href: '/features' },
            { title: 'Contact Us', href: '/contact' },
        ]
    },
    {
        title: "COMPANY",
        links: [
            { title: 'Careers', href: '/careers' },
            { title: 'Terms of Service', href: '/terms' },
            { title: 'Privacy Policy', href: '/privacy' },
            { title: 'Team', href: '/team' },
        ]
    },
    {
        title: "RESOURCES",
        links: [
            { title: 'Help', href: '/help' },
            { title: 'Blog', href: '/blog' },
            { title: 'Press', href: '/press' },
            { title: 'Guidelines', href: '/guidelines' },
        ]
    },
    {
        title: "SOCIAL LINKS",
        links: [
            { title: 'LinkedIn', href: '#' },
            { title: 'Twitter', href: '#' },
            { title: 'Instagram', href: '#' },
            { title: 'Facebook', href: '#' },
        ]
    }
];